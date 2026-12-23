import { describe, it, expect } from 'vitest';
import {
  courseMonths, planPaymentSync, resolveMonthlyFee, paymentsInPeriod,
  isOverdue, DEFAULT_MONTHLY_FEE,
} from './payments';
import { Payment } from '@/types/lms';

const pay = (id: string, month: string, amount: number, status: 'paid' | 'pending'): Payment =>
  ({ id, studentId: 'a', month, amount, status });

describe('mensalidades pelo período do curso', () => {
  it('atravessa anos: ago/2026 a out/2027 gera 15 meses', () => {
    const months = courseMonths('2026-08-15', '2027-10-15');
    expect(months).toHaveLength(15);
    expect(months[0]).toBe('2026-08');
    expect(months[months.length - 1]).toBe('2027-10');
  });
  it('mesmo mês gera 1 mensalidade; datas inválidas geram nenhuma', () => {
    expect(courseMonths('2026-08-01', '2026-08-31')).toEqual(['2026-08']);
    expect(courseMonths('2027-01-01', '2026-01-01')).toEqual([]);
    expect(courseMonths('', '2027-01-01')).toEqual([]);
    expect(courseMonths(undefined, undefined)).toEqual([]);
  });
  it('reconcilia: cria faltantes, atualiza pendentes, remove pendentes fora e preserva pagas', () => {
    const months = courseMonths('2026-08-15', '2027-10-15');
    const existing = [
      pay('1', '2026-01', 299.9, 'paid'),    // paga fora do período: histórico
      pay('2', '2026-02', 299.9, 'pending'), // pendente fora: sai
      pay('3', '2026-08', 299.9, 'paid'),    // paga dentro: valor intacto
      pay('4', '2026-09', 299.9, 'pending'), // pendente dentro: novo valor
      pay('5', '2026-09', 299.9, 'pending'), // duplicata pendente: sai
    ];
    const plan = planPaymentSync(existing, months, 250);
    expect(plan.insertMonths).toHaveLength(13);
    expect(plan.insertMonths).not.toContain('2026-08');
    expect(plan.updateAmountIds).toEqual(['4']);
    expect(plan.deleteIds.sort()).toEqual(['2', '5']);
    expect(plan.keptPaidOutside.map(p => p.id)).toEqual(['1']);
    const period = paymentsInPeriod(existing, months);
    expect(period.map(p => p.id)).toEqual(['3', '4']);
  });
  it('valor do aluno: perfil manda, senão pendentes, senão padrão editável', () => {
    expect(resolveMonthlyFee({ monthlyFee: 180 }, [pay('1', '2026-08', 299.9, 'pending')])).toBe(180);
    expect(resolveMonthlyFee({}, [pay('1', '2026-08', 220, 'pending')])).toBe(220);
    expect(resolveMonthlyFee({}, [])).toBe(DEFAULT_MONTHLY_FEE);
  });
  it('pendente de mês passado é atrasada; paga ou futura não', () => {
    const now = new Date(2026, 11, 23);
    expect(isOverdue(pay('1', '2026-11', 100, 'pending'), now)).toBe(true);
    expect(isOverdue(pay('2', '2026-12', 100, 'pending'), now)).toBe(false);
    expect(isOverdue(pay('3', '2026-11', 100, 'paid'), now)).toBe(false);
  });
});
