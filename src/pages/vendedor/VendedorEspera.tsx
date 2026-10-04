import { useEffect, useState } from 'react';
import { CalendarCheck, Plus, Trash2, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { supabase } from '@/integrations/supabase/client';
import { formatDateTime } from '@/lib/lanhouse';
import { cn } from '@/lib/utils';

type Item = {
  id: string;
  name: string;
  phone: string | null;
  minutos_desejados: number | null;
  note: string | null;
  status: string;
  created_at: string;
};

const STATUS = [
  { value: 'aguardando', label: 'Aguardando' },
  { value: 'atendido', label: 'Atendido' },
  { value: 'desistiu', label: 'Desistiu' },
];

const db = () => (supabase as any).from('lan_lista_espera');

export default function VendedorEspera() {
  const [rows, setRows] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: '', phone: '', minutos: '', note: '' });

  const load = async () => {
    setLoading(true);
    const { data, error } = await db().select('*').order('created_at', { ascending: true });
    setLoading(false);
    if (error) return toast.error(`Erro ao carregar: ${error.message}`);
    setRows(data || []);
  };

  useEffect(() => { load(); }, []);

  const add = async () => {
    if (!form.name.trim()) return toast.error('Informe o nome');
    const mins = parseInt(form.minutos, 10);
    const { data, error } = await db()
      .insert({
        name: form.name.trim(),
        phone: form.phone.trim() || null,
        minutos_desejados: Number.isFinite(mins) ? mins : null,
        note: form.note.trim() || null,
      })
      .select()
      .single();
    if (error) return toast.error(`Erro ao salvar: ${error.message}`);
    setRows((p) => [...p, data]);
    setForm({ name: '', phone: '', minutos: '', note: '' });
    toast.success('Adicionado à lista de espera');
  };

  const setStatus = async (id: string, status: string) => {
    setRows((p) => p.map((r) => (r.id === id ? { ...r, status } : r)));
    const { error } = await db().update({ status, updated_at: new Date().toISOString() }).eq('id', id);
    if (error) { toast.error(error.message); load(); }
  };

  const remove = async (id: string) => {
    const { error } = await db().delete().eq('id', id);
    if (error) return toast.error(error.message);
    setRows((p) => p.filter((r) => r.id !== id));
  };

  const waiting = rows.filter((r) => r.status === 'aguardando');
  const others = rows.filter((r) => r.status !== 'aguardando');

  return (
    <MainLayout title="Lista de espera">
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <CalendarCheck className="h-6 w-6" />
          </span>
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-foreground">Lista de espera da lan house</h2>
            <p className="text-sm text-muted-foreground">{waiting.length} aguardando • salvo no banco de dados</p>
          </div>
          <Button size="sm" variant="outline" onClick={load} disabled={loading}>
            <RefreshCw className={cn('h-4 w-4', loading && 'animate-spin')} /> Atualizar
          </Button>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-1.5"><Label>Nome</Label>
              <Input value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} placeholder="Nome" /></div>
            <div className="space-y-1.5"><Label>Telefone</Label>
              <Input value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} placeholder="(00) 00000-0000" /></div>
            <div className="space-y-1.5"><Label>Minutos desejados</Label>
              <Input inputMode="numeric" value={form.minutos} onChange={(e) => setForm((p) => ({ ...p, minutos: e.target.value.replace(/\D/g, '') }))} placeholder="Ex: 60" /></div>
            <div className="space-y-1.5"><Label>Observação</Label>
              <Input value={form.note} onChange={(e) => setForm((p) => ({ ...p, note: e.target.value }))} placeholder="Opcional" /></div>
          </div>
          <Button className="mt-4" onClick={add}><Plus className="h-4 w-4" /> Adicionar à fila</Button>
        </div>

        <div className="rounded-2xl border border-border divide-y divide-border">
          {[...waiting, ...others].length === 0 ? (
            <p className="p-8 text-center text-muted-foreground">{loading ? 'Carregando…' : 'Fila vazia.'}</p>
          ) : (
            [...waiting, ...others].map((r) => (
              <div key={r.id} className={cn('flex flex-wrap items-center gap-3 p-3', r.status !== 'aguardando' && 'opacity-60')}>
                <span className="w-8 text-center font-mono text-primary">
                  {r.status === 'aguardando' ? waiting.indexOf(r) + 1 : '—'}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-foreground truncate">{r.name}</p>
                  <p className="text-xs text-muted-foreground truncate">
                    {[r.phone, r.minutos_desejados ? `${r.minutos_desejados} min` : null, r.note, formatDateTime(r.created_at)].filter(Boolean).join(' • ')}
                  </p>
                </div>
                <Select value={r.status} onValueChange={(v) => setStatus(r.id, v)}>
                  <SelectTrigger className="h-9 w-36"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {STATUS.map((s) => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}
                  </SelectContent>
                </Select>
                <Button size="icon" variant="ghost" className="text-destructive" onClick={() => remove(r.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))
          )}
        </div>
      </div>
    </MainLayout>
  );
}
