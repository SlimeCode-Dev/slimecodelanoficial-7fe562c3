import { Expense, GameTimeTransaction, Payment } from '@/types/lms';
import { currentMonthKey, isOverdue } from '@/lib/payments';

/** Mês "YYYY-MM" de uma data ISO no fuso local (createdAt/paidAt são timestamps). */
export function localMonthKey(iso?: string | null): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return currentMonthKey(date);
}

export interface MonthReport {
  month: string;
  academyReceived: number; // mensalidades pagas com paidAt no mês
  academyReceivedCount: number;
  academyPending: number; // mensalidades do mês ainda pendentes (não atrasadas)
  academyPendingCount: number;
  academyOverdue: number; // mensalidades do mês atrasadas
  academyOverdueCount: number;
  gameHouseRevenue: number; // vendas de tempo no mês
  gameHouseMinutes: number;
  gameHouseSales: number;
  expensesTotal: number;
  expensesCount: number;
  totalIn: number; // academyReceived + gameHouseRevenue
  balance: number; // totalIn - expensesTotal
}

export function buildMonthReport(
  month: string,
  payments: Payment[],
  gameTransactions: GameTimeTransaction[],
  expenses: Expense[],
  now = new Date(),
): MonthReport {
  const received = payments.filter(p => p.status === 'paid' && localMonthKey(p.paidAt) === month);
  const monthPayments = payments.filter(p => p.month === month && p.status === 'pending');
  const overdue = monthPayments.filter(p => isOverdue(p, now));
  const pending = monthPayments.filter(p => !isOverdue(p, now));
  const sales = gameTransactions.filter(t => t.amountPaid > 0 && localMonthKey(t.createdAt) === month);
  const monthExpenses = expenses.filter(e => localMonthKey(e.createdAt) === month);
  const sum = (values: number[]) => values.reduce((s, v) => s + v, 0);

  const academyReceived = sum(received.map(p => p.amount));
  const gameHouseRevenue = sum(sales.map(t => t.amountPaid));
  const expensesTotal = sum(monthExpenses.map(e => e.amount));
  const totalIn = academyReceived + gameHouseRevenue;

  return {
    month,
    academyReceived,
    academyReceivedCount: received.length,
    academyPending: sum(pending.map(p => p.amount)),
    academyPendingCount: pending.length,
    academyOverdue: sum(overdue.map(p => p.amount)),
    academyOverdueCount: overdue.length,
    gameHouseRevenue,
    gameHouseMinutes: sum(sales.map(t => Math.max(0, t.minutes))),
    gameHouseSales: sales.length,
    expensesTotal,
    expensesCount: monthExpenses.length,
    totalIn,
    balance: totalIn - expensesTotal,
  };
}

/** Últimos N meses terminando no mês selecionado (para o gráfico de evolução). */
export function lastMonths(endMonth: string, count: number): string[] {
  const [year, month] = endMonth.split('-').map(Number);
  return Array.from({ length: count }, (_, i) => {
    const index = month - 1 - (count - 1 - i);
    const y = year + Math.floor(index / 12);
    const m = ((index % 12) + 12) % 12;
    return `${y}-${String(m + 1).padStart(2, '0')}`;
  });
}

export function expensesByCategory(expenses: Expense[], month: string) {
  const map = new Map<string, number>();
  for (const e of expenses) {
    if (localMonthKey(e.createdAt) !== month) continue;
    map.set(e.category || 'Outros', (map.get(e.category || 'Outros') || 0) + e.amount);
  }
  return [...map.entries()]
    .map(([category, total]) => ({ category, total }))
    .sort((a, b) => b.total - a.total);
}

const csvCell = (value: string | number) => `"${String(value).replace(/"/g, '""')}"`;

/** CSV do mês: resumo + lançamentos de prejuízos/despesas. */
export function monthReportCsv(report: MonthReport, expenses: Expense[]): string {
  const money = (v: number) => v.toFixed(2).replace('.', ',');
  const lines = [
    ['Relatório financeiro', report.month].map(csvCell).join(';'),
    ['Academy - mensalidades recebidas', money(report.academyReceived)].map(csvCell).join(';'),
    ['Academy - pendentes do mês', money(report.academyPending)].map(csvCell).join(';'),
    ['Academy - atrasadas do mês', money(report.academyOverdue)].map(csvCell).join(';'),
    ['Game House - receita', money(report.gameHouseRevenue)].map(csvCell).join(';'),
    ['Total de entradas', money(report.totalIn)].map(csvCell).join(';'),
    ['Prejuízos/despesas', money(report.expensesTotal)].map(csvCell).join(';'),
    ['Saldo do mês', money(report.balance)].map(csvCell).join(';'),
    '',
    ['Data', 'Descrição', 'Categoria', 'Valor'].map(csvCell).join(';'),
    ...expenses
      .filter(e => localMonthKey(e.createdAt) === report.month)
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
      .map(e => [e.createdAt.slice(0, 10), e.description, e.category, money(e.amount)].map(csvCell).join(';')),
  ];
  return lines.join('\n');
}
