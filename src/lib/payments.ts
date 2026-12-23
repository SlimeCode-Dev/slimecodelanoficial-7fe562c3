import { Payment, User } from '@/types/lms';

/** Valor inicial apenas para alunos antigos sem valor configurado. */
export const DEFAULT_MONTHLY_FEE = 299.9;

export const MONTH_NAMES = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
];

const monthKey = (year: number, month: number) =>
  `${year}-${String(month).padStart(2, '0')}`;

/** Extrai "YYYY-MM" de uma data ISO (YYYY-MM-DD) sem sofrer com fuso. */
export function monthOfDate(date?: string | null): string | null {
  if (!date) return null;
  const match = /^(\d{4})-(\d{2})/.exec(date);
  if (!match) return null;
  const month = Number(match[2]);
  return month >= 1 && month <= 12 ? `${match[1]}-${match[2]}` : null;
}

/**
 * Meses de mensalidade entre o início e o término do curso (inclusive).
 * Ex.: 2026-08-15 → 2027-10-15 gera 2026-08 … 2027-10 (15 meses).
 * Datas ausentes/inválidas ou término antes do início geram lista vazia.
 */
export function courseMonths(startDate?: string | null, endDate?: string | null): string[] {
  const start = monthOfDate(startDate);
  const end = monthOfDate(endDate);
  if (!start || !end || end < start) return [];
  const [startYear, startMonth] = start.split('-').map(Number);
  const [endYear, endMonth] = end.split('-').map(Number);
  const total = (endYear - startYear) * 12 + (endMonth - startMonth) + 1;
  if (total > 240) return []; // proteção contra datas absurdas
  return Array.from({ length: total }, (_, i) => {
    const index = startMonth - 1 + i;
    return monthKey(startYear + Math.floor(index / 12), (index % 12) + 1);
  });
}

export function monthLabel(month: string): string {
  const [year, m] = month.split('-').map(Number);
  return MONTH_NAMES[m - 1] ? `${MONTH_NAMES[m - 1]} ${year}` : month;
}

export function groupMonthsByYear(months: string[]): { year: string; months: string[] }[] {
  const groups = new Map<string, string[]>();
  for (const month of months) {
    const year = month.slice(0, 4);
    groups.set(year, [...(groups.get(year) || []), month]);
  }
  return [...groups.entries()].map(([year, list]) => ({ year, months: list }));
}

/** Mês atual no fuso local (toISOString usa UTC e vira o mês antes da hora). */
export function currentMonthKey(now = new Date()): string {
  return monthKey(now.getFullYear(), now.getMonth() + 1);
}

export function isOverdue(payment: Pick<Payment, 'month' | 'status'>, now = new Date()): boolean {
  return payment.status === 'pending' && payment.month < currentMonthKey(now);
}

/**
 * Valor mensal do aluno: o configurado no perfil; senão o das mensalidades
 * pendentes existentes; senão o padrão inicial (editável).
 */
export function resolveMonthlyFee(
  student: Pick<User, 'monthlyFee'>,
  payments: Payment[],
): number {
  if (typeof student.monthlyFee === 'number' && student.monthlyFee > 0) {
    return student.monthlyFee;
  }
  const sorted = [...payments].sort((a, b) => a.month.localeCompare(b.month));
  const pending = sorted.filter(p => p.status === 'pending' && p.amount > 0);
  if (pending.length) return pending[pending.length - 1].amount;
  const any = sorted.filter(p => p.amount > 0);
  return any.length ? any[any.length - 1].amount : DEFAULT_MONTHLY_FEE;
}

export interface PaymentSyncPlan {
  /** Meses do período ainda sem mensalidade. */
  insertMonths: string[];
  /** Pendentes do período cujo valor deve virar o valor configurado. */
  updateAmountIds: string[];
  /** Pendentes fora do período (e duplicadas) que devem sair da grade. */
  deleteIds: string[];
  /** Pagas fora do período: histórico preservado, fora dos totais do período. */
  keptPaidOutside: Payment[];
}

/**
 * Reconcilia as mensalidades existentes com o período/valor do aluno.
 * Pagamentos baixados nunca são apagados nem têm o valor alterado.
 */
export function planPaymentSync(
  existing: Payment[],
  months: string[],
  monthlyFee: number,
): PaymentSyncPlan {
  const inPeriod = new Set(months);
  const seen = new Set<string>();
  const plan: PaymentSyncPlan = {
    insertMonths: [],
    updateAmountIds: [],
    deleteIds: [],
    keptPaidOutside: [],
  };
  // Pagas primeiro: se houver duplicata no mês, a paga é a que fica.
  const ordered = [...existing].sort((a, b) =>
    a.month.localeCompare(b.month) || (a.status === 'paid' ? -1 : 1));
  for (const payment of ordered) {
    if (!inPeriod.has(payment.month)) {
      if (payment.status === 'paid') plan.keptPaidOutside.push(payment);
      else plan.deleteIds.push(payment.id);
      continue;
    }
    if (seen.has(payment.month)) {
      if (payment.status === 'paid') plan.keptPaidOutside.push(payment);
      else plan.deleteIds.push(payment.id);
      continue;
    }
    seen.add(payment.month);
    if (payment.status === 'pending' && payment.amount !== monthlyFee) {
      plan.updateAmountIds.push(payment.id);
    }
  }
  plan.insertMonths = months.filter(month => !seen.has(month));
  return plan;
}

/** Mensalidades do aluno dentro do período do curso (sem duplicatas). */
export function paymentsInPeriod(payments: Payment[], months: string[]): Payment[] {
  const inPeriod = new Set(months);
  const byMonth = new Map<string, Payment>();
  for (const payment of payments) {
    if (!inPeriod.has(payment.month)) continue;
    const current = byMonth.get(payment.month);
    if (!current || (current.status !== 'paid' && payment.status === 'paid')) {
      byMonth.set(payment.month, payment);
    }
  }
  return [...byMonth.values()].sort((a, b) => a.month.localeCompare(b.month));
}
