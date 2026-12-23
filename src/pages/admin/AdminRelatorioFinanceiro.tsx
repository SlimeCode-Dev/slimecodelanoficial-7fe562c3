import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, BarChart3, Clock, Download, Gamepad2, GraduationCap, Pencil, Plus, Trash2, TrendingDown, TrendingUp, Wallet } from 'lucide-react';
import { toast } from 'sonner';
import { MainLayout } from '@/components/layout/MainLayout';
import { StatCard } from '@/components/dashboard/StatCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useLMS } from '@/contexts/LMSContext';
import { supabase } from '@/integrations/supabase/client';
import { currentMonthKey, monthLabel } from '@/lib/payments';
import { buildMonthReport, expensesByCategory, lastMonths, localMonthKey, monthReportCsv } from '@/lib/financial-report';
import { EXPENSE_CATEGORIES, Expense } from '@/types/lms';

const brl = (v: number) => `R$ ${v.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
type Row = Expense & { source: 'cloud' | 'local' };

export default function AdminRelatorioFinanceiro() {
  const { users, payments, gameTimeTransactions, expenses: localExpenses, addExpense, deleteExpense, getTurmaById } = useLMS();
  const [month, setMonth] = useState(currentMonthKey());
  const [cloudExpenses, setCloudExpenses] = useState<Row[] | null>(null); // null = tabela ainda não aplicada
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Row | null>(null);
  const [form, setForm] = useState({ description: '', category: 'Outros', amount: '', date: new Date().toISOString().slice(0, 10) });

  const loadCloud = async () => {
    const { data, error } = await supabase.from('company_expenses' as never).select('*').order('expense_date', { ascending: false });
    if (error || !data) { setCloudExpenses(null); return; }
    type CloudRow = { id: string; description: string; category: string; amount: number; note: string | null; expense_date: string; created_by: string | null };
    setCloudExpenses((data as unknown as CloudRow[]).map(r => ({
      id: r.id, description: r.description, category: r.category, amount: Number(r.amount),
      note: r.note || undefined, createdAt: `${r.expense_date}T12:00:00`, createdBy: r.created_by || '', source: 'cloud' as const,
    })));
  };
  useEffect(() => { void loadCloud(); }, []);

  const expenses: Row[] = useMemo(() => {
    const cloud = cloudExpenses || [];
    const cloudIds = new Set(cloud.map(e => e.id));
    const local = (localExpenses || []).filter(e => !cloudIds.has(e.id)).map(e => ({ ...e, source: 'local' as const }));
    return [...cloud, ...local].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [cloudExpenses, localExpenses]);

  const report = useMemo(
    () => buildMonthReport(month, payments, gameTimeTransactions || [], expenses),
    [month, payments, gameTimeTransactions, expenses],
  );
  const evolution = useMemo(
    () => lastMonths(month, 6).map(m => buildMonthReport(m, payments, gameTimeTransactions || [], expenses)),
    [month, payments, gameTimeTransactions, expenses],
  );
  const maxBar = Math.max(1, ...evolution.flatMap(r => [r.totalIn, r.expensesTotal]));
  const categories = expensesByCategory(expenses, month);
  const monthExpenses = expenses.filter(e => localMonthKey(e.createdAt) === month);

  const months = useMemo(() => {
    const keys = new Set<string>([currentMonthKey(), month]);
    payments.forEach(p => keys.add(p.month));
    (gameTimeTransactions || []).forEach(t => { const k = localMonthKey(t.createdAt); if (k) keys.add(k); });
    expenses.forEach(e => { const k = localMonthKey(e.createdAt); if (k) keys.add(k); });
    return [...keys].sort().reverse();
  }, [payments, gameTimeTransactions, expenses, month]);

  // Academy por turma (mensalidades do mês)
  const byTurma = useMemo(() => {
    const map = new Map<string, { received: number; open: number }>();
    for (const p of payments.filter(p => p.month === month)) {
      const student = users.find(u => u.id === p.studentId);
      const name = student?.turmaId ? getTurmaById(student.turmaId)?.name || 'Sem turma' : 'Sem turma';
      const entry = map.get(name) || { received: 0, open: 0 };
      if (p.status === 'paid') entry.received += p.amount; else entry.open += p.amount;
      map.set(name, entry);
    }
    return [...map.entries()].map(([name, v]) => ({ name, ...v })).sort((a, b) => b.received + b.open - (a.received + a.open));
  }, [payments, users, month, getTurmaById]);

  const openForm = (row?: Row) => {
    setEditing(row || null);
    setForm(row
      ? { description: row.description, category: row.category, amount: String(row.amount).replace('.', ','), date: row.createdAt.slice(0, 10) }
      : { description: '', category: 'Outros', amount: '', date: `${month}-01` > new Date().toISOString().slice(0, 10) ? `${month}-01` : new Date().toISOString().slice(0, 10) });
    setFormOpen(true);
  };

  const saveExpense = async () => {
    const amount = Number(form.amount.replace(/\./g, '').replace(',', '.'));
    if (!form.description.trim() || !(amount > 0) || !form.date) { toast.error('Preencha descrição, valor maior que zero e data.'); return; }
    const payload = { description: form.description.trim(), category: form.category, amount, expense_date: form.date };
    if (cloudExpenses !== null) {
      const query = editing?.source === 'cloud'
        ? supabase.from('company_expenses' as never).update(payload as never).eq('id', editing.id)
        : supabase.from('company_expenses' as never).insert(payload as never);
      const { error } = await query;
      if (error) { toast.error('Não foi possível salvar: ' + error.message); return; }
      if (editing?.source === 'local') deleteExpense(editing.id);
      await loadCloud();
    } else {
      if (editing) deleteExpense(editing.id);
      addExpense({ description: payload.description, category: payload.category, amount, createdAt: `${form.date}T12:00:00` });
    }
    toast.success(editing ? 'Prejuízo atualizado.' : 'Prejuízo lançado.');
    setFormOpen(false);
  };

  const removeExpense = async (row: Row) => {
    if (row.source === 'cloud') {
      const { error } = await supabase.from('company_expenses' as never).delete().eq('id', row.id);
      if (error) { toast.error('Não foi possível excluir: ' + error.message); return; }
      await loadCloud();
    } else deleteExpense(row.id);
    toast.success('Lançamento excluído.');
  };

  const exportCsv = () => {
    const blob = new Blob(['\uFEFF' + monthReportCsv(report, expenses)], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `relatorio-financeiro-${month}.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <MainLayout title="Relatório Financeiro">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">Toda a empresa: Academy + Game House − prejuízos do mês.</p>
          <div className="flex gap-2">
            <Select value={month} onValueChange={setMonth}>
              <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
              <SelectContent>{months.map(m => <SelectItem key={m} value={m}>{monthLabel(m)}</SelectItem>)}</SelectContent>
            </Select>
            <Button variant="outline" onClick={exportCsv}><Download className="mr-1 h-4 w-4" />CSV</Button>
          </div>
        </div>

        {cloudExpenses === null && (
          <div className="rounded-xl border border-warning/40 bg-warning/10 p-4 text-sm text-foreground">
            A tabela de prejuízos no Supabase ainda não foi aplicada (migration <code>company_expenses</code>). Por enquanto os lançamentos ficam salvos neste navegador; aplique a migration pelo Lovable para sincronizar entre aparelhos.
          </div>
        )}

        <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard title="Entradas do mês" value={brl(report.totalIn)} icon={<TrendingUp className="h-6 w-6 text-accent" />} trend="Academy + Game House" variant="accent" />
          <StatCard title="Prejuízos / despesas" value={brl(report.expensesTotal)} icon={<TrendingDown className="h-6 w-6 text-destructive" />} trend={`${report.expensesCount} lançamento(s)`} />
          <StatCard title="Saldo do mês" value={brl(report.balance)} icon={<Wallet className="h-6 w-6 text-primary" />} trend={report.balance >= 0 ? 'Lucro no mês' : 'Prejuízo no mês'} variant={report.balance >= 0 ? 'primary' : 'warning'} />
          <StatCard title="A receber (Academy)" value={brl(report.academyPending + report.academyOverdue)} icon={<Clock className="h-6 w-6 text-warning" />} trend={`${report.academyPendingCount} pendente(s) · ${report.academyOverdueCount} atrasada(s)`} variant="warning" />
        </div>

        <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-border bg-card p-6 space-y-4">
            <h2 className="flex items-center gap-2 font-semibold text-foreground"><GraduationCap className="h-5 w-5 text-primary" />Academy</h2>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between"><dt className="text-muted-foreground">Mensalidades recebidas ({report.academyReceivedCount})</dt><dd className="font-semibold text-success">{brl(report.academyReceived)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">Pendentes do mês ({report.academyPendingCount})</dt><dd className="font-medium">{brl(report.academyPending)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">Atrasadas do mês ({report.academyOverdueCount})</dt><dd className="font-medium text-destructive">{brl(report.academyOverdue)}</dd></div>
            </dl>
            {byTurma.length > 0 && (
              <div className="border-t border-border pt-3 space-y-2">
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Por turma (mensalidades do mês)</p>
                {byTurma.map(t => (
                  <div key={t.name} className="flex justify-between text-sm"><span>{t.name}</span><span className="text-muted-foreground">recebido <b className="text-foreground">{brl(t.received)}</b> · aberto <b className="text-foreground">{brl(t.open)}</b></span></div>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-border bg-card p-6 space-y-4">
            <h2 className="flex items-center gap-2 font-semibold text-foreground"><Gamepad2 className="h-5 w-5 text-primary" />Game House</h2>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between"><dt className="text-muted-foreground">Receita de tempo vendido</dt><dd className="font-semibold text-success">{brl(report.gameHouseRevenue)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">Vendas no mês</dt><dd className="font-medium">{report.gameHouseSales}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">Horas vendidas</dt><dd className="font-medium">{(report.gameHouseMinutes / 60).toLocaleString('pt-BR', { maximumFractionDigits: 1 })}h</dd></div>
            </dl>
            <p className="text-xs text-muted-foreground">Fonte: transações de tempo da lan house/game house registradas no sistema.</p>
          </section>
        </div>

        <section className="rounded-2xl border border-border bg-card p-6 space-y-4">
          <h2 className="flex items-center gap-2 font-semibold text-foreground"><BarChart3 className="h-5 w-5 text-primary" />Entradas × prejuízos — últimos 6 meses</h2>
          <div className="flex items-end gap-3 sm:gap-6 h-44">
            {evolution.map(r => (
              <button key={r.month} onClick={() => setMonth(r.month)} className="flex-1 flex flex-col items-center gap-2 min-w-0" title={`${monthLabel(r.month)}: entradas ${brl(r.totalIn)} · prejuízos ${brl(r.expensesTotal)}`}>
                <div className="flex items-end gap-1 h-32 w-full justify-center">
                  <div className="w-3 sm:w-5 rounded-t bg-success/80" style={{ height: `${Math.max(2, (r.totalIn / maxBar) * 100)}%` }} />
                  <div className="w-3 sm:w-5 rounded-t bg-destructive/80" style={{ height: `${Math.max(2, (r.expensesTotal / maxBar) * 100)}%` }} />
                </div>
                <span className={`text-[11px] ${r.month === month ? 'font-bold text-foreground' : 'text-muted-foreground'}`}>{monthLabel(r.month).slice(0, 3)}/{r.month.slice(2, 4)}</span>
              </button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground"><span className="text-success">■</span> Entradas &nbsp;<span className="text-destructive">■</span> Prejuízos/despesas · toque num mês para abrir</p>
        </section>

        <section className="rounded-2xl border border-border bg-card p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 font-semibold text-foreground"><TrendingDown className="h-5 w-5 text-destructive" />Prejuízos do mês — {monthLabel(month)}</h2>
            <Button onClick={() => openForm()} className="gradient-accent text-accent-foreground"><Plus className="mr-1 h-4 w-4" />Lançar prejuízo</Button>
          </div>
          {categories.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {categories.map(c => <span key={c.category} className="rounded-full bg-destructive/10 px-3 py-1 text-xs font-medium text-destructive">{c.category}: {brl(c.total)}</span>)}
            </div>
          )}
          {monthExpenses.length === 0 ? (
            <p className="flex items-center gap-2 text-sm text-muted-foreground"><AlertCircle className="h-4 w-4" />Nenhum prejuízo lançado neste mês.</p>
          ) : (
            <ul className="divide-y divide-border">
              {monthExpenses.map(e => (
                <li key={`${e.source}-${e.id}`} className="flex items-center gap-3 py-3">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground truncate">{e.description}</p>
                    <p className="text-xs text-muted-foreground">{e.category} · {new Date(e.createdAt).toLocaleDateString('pt-BR')}</p>
                  </div>
                  <span className="font-semibold text-destructive">− {brl(e.amount)}</span>
                  <Button size="icon" variant="ghost" onClick={() => openForm(e)} aria-label="Editar"><Pencil className="h-4 w-4" /></Button>
                  <Button size="icon" variant="ghost" onClick={() => void removeExpense(e)} aria-label="Excluir"><Trash2 className="h-4 w-4" /></Button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{editing ? 'Editar prejuízo' : 'Lançar prejuízo / despesa'}</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2"><Label>Descrição</Label><Input value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Ex.: conta de energia, manutenção do PC03" /></div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2"><Label>Valor (R$)</Label><Input inputMode="decimal" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} placeholder="0,00" /></div>
              <div className="space-y-2"><Label>Data</Label><Input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} /></div>
            </div>
            <div className="space-y-2">
              <Label>Categoria</Label>
              <Select value={form.category} onValueChange={v => setForm({ ...form, category: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{EXPENSE_CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <Button onClick={() => void saveExpense()} className="w-full gradient-accent text-accent-foreground">{editing ? 'Salvar alterações' : 'Lançar prejuízo'}</Button>
          </div>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}
