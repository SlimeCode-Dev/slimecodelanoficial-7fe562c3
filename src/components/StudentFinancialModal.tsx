import { useState, useMemo, useEffect } from 'react';
import { Check, Clock, DollarSign, Calendar, RotateCcw, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
import { useLMS } from '@/contexts/LMSContext';
import { summarizePayments } from '@/lib/academic';
import {
  courseMonths, groupMonthsByYear, monthLabel, paymentsInPeriod,
  planPaymentSync, resolveMonthlyFee, isOverdue,
} from '@/lib/payments';
import { User } from '@/types/lms';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';

interface StudentFinancialModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  student: User;
}

const formatBRL = (value: number) =>
  `R$ ${value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;

export function StudentFinancialModal({ open, onOpenChange, student }: StudentFinancialModalProps) {
  const { payments, markPaymentAsPaid, markPaymentAsPending, updateUser, syncStudentPayments, getTurmaById } = useLMS();
  const [courseStartDate, setCourseStartDate] = useState(student.courseStartDate || '');
  const [courseEndDate, setCourseEndDate] = useState(student.courseEndDate || '');
  const [monthlyFeeInput, setMonthlyFeeInput] = useState('');
  const [saving, setSaving] = useState(false);

  const studentPayments = useMemo(
    () => payments.filter(p => p.studentId === student.id),
    [payments, student.id],
  );
  const monthlyFee = resolveMonthlyFee(student, studentPayments);

  // Ao abrir (ou trocar de aluno), recarrega os campos com os dados atuais.
  useEffect(() => {
    if (open) {
      setCourseStartDate(student.courseStartDate || '');
      setCourseEndDate(student.courseEndDate || '');
      setMonthlyFeeInput(String(monthlyFee).replace('.', ','));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, student.id]);

  const months = useMemo(
    () => courseMonths(student.courseStartDate, student.courseEndDate),
    [student.courseStartDate, student.courseEndDate],
  );
  const periodPayments = useMemo(
    () => paymentsInPeriod(studentPayments, months),
    [studentPayments, months],
  );
  const plan = useMemo(
    () => planPaymentSync(studentPayments, months, monthlyFee),
    [studentPayments, months, monthlyFee],
  );
  const needsSync = months.length > 0 &&
    (plan.insertMonths.length > 0 || plan.deleteIds.length > 0 || plan.updateAmountIds.length > 0);

  const summary = summarizePayments(periodPayments);
  const turma = student.turmaId ? getTurmaById(student.turmaId) : null;
  const getPaymentForMonth = (month: string) => periodPayments.find(p => p.month === month);

  const parseFee = () => {
    const value = Number(monthlyFeeInput.replace(/\./g, '').replace(',', '.'));
    return Number.isFinite(value) && value > 0 ? Math.round(value * 100) / 100 : null;
  };

  const handleSave = async () => {
    if (!courseStartDate || !courseEndDate) {
      toast.error('Informe a data de início e a previsão de término do curso.');
      return;
    }
    if (courseEndDate < courseStartDate) {
      toast.error('A previsão de término não pode ser antes do início do curso.');
      return;
    }
    const fee = parseFee();
    if (fee === null) {
      toast.error('Informe um valor de mensalidade válido, maior que zero.');
      return;
    }
    setSaving(true);
    try {
      await updateUser(student.id, { courseStartDate, courseEndDate, monthlyFee: fee });
      await syncStudentPayments(student.id, { courseStartDate, courseEndDate, monthlyFee: fee });
      toast.success('Datas e valor salvos. Mensalidades organizadas pelo período do curso.');
    } catch {
      // Os erros já são exibidos pelos contextos.
    } finally {
      setSaving(false);
    }
  };

  const handleSync = async () => {
    setSaving(true);
    try {
      await syncStudentPayments(student.id);
      toast.success('Mensalidades organizadas pelo período do curso.');
    } catch {
      // idem
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[95vw] sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full gradient-primary">
              <span className="text-sm font-medium text-primary-foreground">
                {student.name.charAt(0)}
              </span>
            </div>
            <div>
              <span className="block">{student.name}</span>
              <span className="text-sm font-normal text-muted-foreground">{student.email}</span>
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          <div className="flex flex-wrap gap-2">
            {turma && <Badge variant="secondary">{turma.name}</Badge>}
            {student.cpf && <Badge variant="outline">CPF: {student.cpf}</Badge>}
          </div>

          {/* Datas e valor da mensalidade */}
          <div className="rounded-xl border border-border p-4 space-y-4">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Datas do Curso e Mensalidade
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startDate">Data de Início</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={courseStartDate}
                  onChange={(e) => setCourseStartDate(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="endDate">Previsão de Término</Label>
                <Input
                  id="endDate"
                  type="date"
                  value={courseEndDate}
                  onChange={(e) => setCourseEndDate(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="monthlyFee">Valor da Mensalidade (R$)</Label>
                <Input
                  id="monthlyFee"
                  inputMode="decimal"
                  placeholder="Ex.: 250,00"
                  value={monthlyFeeInput}
                  onChange={(e) => setMonthlyFeeInput(e.target.value)}
                />
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              As mensalidades seguem o período do curso. Ao salvar, meses pendentes fora do
              período saem da grade, os pendentes passam para o valor configurado e os já
              pagos são preservados sem alteração.
            </p>
            <Button size="sm" onClick={handleSave} variant="outline" disabled={saving}>
              {saving ? 'Salvando…' : 'Salvar Datas e Valor'}
            </Button>
          </div>

          {/* Resumo do período */}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl border border-border bg-success/5 p-4">
              <p className="text-sm text-muted-foreground">Total Pago ({summary.paidCount} parcelas)</p>
              <p className="text-xl font-bold text-success">{formatBRL(summary.paid)}</p>
            </div>
            <div className="rounded-xl border border-border bg-warning/5 p-4">
              <p className="text-sm text-muted-foreground">Total Pendente ({summary.pendingCount} parcelas)</p>
              <p className="text-xl font-bold text-warning">{formatBRL(summary.owed)}</p>
            </div>
          </div>

          {/* Mensalidades do período */}
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <DollarSign className="h-4 w-4" />
                Mensalidades{months.length > 0 && ` (${months.length} meses)`}
              </h3>
              {needsSync && (
                <Button size="sm" variant="outline" onClick={handleSync} disabled={saving}>
                  Organizar Mensalidades
                </Button>
              )}
            </div>

            {months.length === 0 ? (
              <p className="text-sm text-muted-foreground rounded-lg border border-dashed border-border p-4">
                Defina a data de início e a previsão de término acima e salve para gerar as
                mensalidades do período do curso.
              </p>
            ) : (
              groupMonthsByYear(months).map(({ year, months: yearMonths }) => (
                <div key={year} className="space-y-2">
                  <h4 className="text-sm font-semibold text-muted-foreground">{year}</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {yearMonths.map((month) => {
                      const payment = getPaymentForMonth(month);
                      const overdue = payment ? isOverdue(payment) : false;
                      return (
                        <div
                          key={month}
                          className={`rounded-lg border p-3 ${
                            payment?.status === 'paid'
                              ? 'border-success/30 bg-success/5'
                              : overdue
                                ? 'border-destructive/40 bg-destructive/5'
                                : payment
                                  ? 'border-warning/30 bg-warning/5'
                                  : 'border-border bg-muted/30'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">{monthLabel(month)}</span>
                            {payment ? (
                              <span className={`inline-flex items-center gap-1 text-xs font-medium ${
                                payment.status === 'paid'
                                  ? 'text-success'
                                  : overdue ? 'text-destructive' : 'text-warning'
                              }`}>
                                {payment.status === 'paid'
                                  ? <Check className="h-3 w-3" />
                                  : overdue
                                    ? <AlertCircle className="h-3 w-3" />
                                    : <Clock className="h-3 w-3" />}
                                {payment.status === 'paid' ? 'Pago' : overdue ? 'Atrasado' : 'Pendente'}
                              </span>
                            ) : (
                              <span className="text-xs text-muted-foreground">Não gerada</span>
                            )}
                          </div>
                          <div className="mt-2 flex items-center justify-between">
                            <span className="text-sm text-foreground">
                              {formatBRL(payment?.amount ?? monthlyFee)}
                            </span>
                            {payment?.status === 'pending' && (
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-7 px-2 text-xs gradient-accent text-accent-foreground"
                                onClick={() => markPaymentAsPaid(payment.id)}
                              >
                                <Check className="h-3 w-3 mr-1" />
                                Baixar
                              </Button>
                            )}
                            {payment?.status === 'paid' && (
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-7 px-2 text-xs text-muted-foreground hover:text-warning"
                                onClick={() => markPaymentAsPending(payment.id)}
                                title="Desfazer pagamento"
                              >
                                <RotateCcw className="h-3 w-3 mr-1" />
                                Desfazer
                              </Button>
                            )}
                          </div>
                          {payment?.status === 'paid' && payment.paidAt && (
                            <p className="text-xs text-muted-foreground mt-1">
                              Pago em {new Date(payment.paidAt).toLocaleDateString('pt-BR')}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))
            )}

            {plan.keptPaidOutside.length > 0 && (
              <div className="rounded-lg border border-border bg-muted/20 p-3 space-y-1">
                <p className="text-sm font-medium">Histórico fora do período atual</p>
                <p className="text-xs text-muted-foreground">
                  Pagamentos já baixados fora das datas do curso foram preservados e não entram
                  nos totais acima:
                </p>
                <ul className="text-xs text-muted-foreground">
                  {plan.keptPaidOutside.map(p => (
                    <li key={p.id}>
                      {monthLabel(p.month)} — {formatBRL(p.amount)} (pago)
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
