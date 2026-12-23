import { describe, expect, it } from 'vitest';
import { buildMonthReport, expensesByCategory, lastMonths, monthReportCsv } from './financial-report';
import { Expense, GameTimeTransaction, Payment } from '@/types/lms';

const payments: Payment[] = [
  { id: '1', studentId: 'a', month: '2026-12', amount: 300, status: 'paid', paidAt: '2026-12-10T12:00:00' },
  { id: '2', studentId: 'b', month: '2026-11', amount: 250, status: 'paid', paidAt: '2026-12-02T12:00:00' },
  { id: '3', studentId: 'c', month: '2026-12', amount: 200, status: 'pending' },
  { id: '4', studentId: 'd', month: '2026-12', amount: 100, status: 'paid', paidAt: '2026-11-20T12:00:00' },
];
const sales: GameTimeTransaction[] = [
  { id: '1', userId: 'x', sellerId: 's', minutes: 120, amountPaid: 10, createdAt: '2026-12-05T12:00:00' },
  { id: '2', userId: 'y', sellerId: 's', minutes: -60, amountPaid: 0, createdAt: '2026-12-06T12:00:00' },
  { id: '3', userId: 'z', sellerId: 's', minutes: 60, amountPaid: 5, createdAt: '2026-11-06T12:00:00' },
];
const expenses: Expense[] = [
  { id: '1', description: 'Aluguel', category: 'Aluguel', amount: 400, createdAt: '2026-12-01T12:00:00', createdBy: 'admin' },
  { id: '2', description: 'Energia', category: 'Energia', amount: 80, createdAt: '2026-12-15T12:00:00', createdBy: 'admin' },
  { id: '3', description: 'Antiga', category: 'Outros', amount: 999, createdAt: '2026-11-15T12:00:00', createdBy: 'admin' },
];

describe('buildMonthReport', () => {
  it('agrega Academy, Game House, prejuízos e saldo do mês', () => {
    const r = buildMonthReport('2026-12', payments, sales, expenses, new Date('2026-12-23T12:00:00'));
    expect(r.academyReceived).toBe(550); // pagas em dezembro, mesmo a de novembro
    expect(r.academyPending).toBe(200);
    expect(r.academyOverdue).toBe(0);
    expect(r.gameHouseRevenue).toBe(10);
    expect(r.gameHouseMinutes).toBe(120);
    expect(r.expensesTotal).toBe(480);
    expect(r.totalIn).toBe(560);
    expect(r.balance).toBe(80);
  });

  it('marca pendente de mês passado como atrasada', () => {
    const r = buildMonthReport('2026-12', payments, [], [], new Date('2027-01-10T12:00:00'));
    expect(r.academyOverdue).toBe(200);
    expect(r.academyPending).toBe(0);
  });
});

describe('lastMonths / categorias / CSV', () => {
  it('atravessa o ano', () => {
    expect(lastMonths('2027-02', 4)).toEqual(['2026-11', '2026-12', '2027-01', '2027-02']);
  });
  it('agrupa prejuízos por categoria', () => {
    expect(expensesByCategory(expenses, '2026-12')).toEqual([
      { category: 'Aluguel', total: 400 },
      { category: 'Energia', total: 80 },
    ]);
  });
  it('gera CSV com resumo e lançamentos', () => {
    const r = buildMonthReport('2026-12', payments, sales, expenses, new Date('2026-12-23T12:00:00'));
    const csv = monthReportCsv(r, expenses);
    expect(csv).toContain('"Saldo do mês";"80,00"');
    expect(csv).toContain('"Aluguel"');
    expect(csv).not.toContain('Antiga');
  });
});
