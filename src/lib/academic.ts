import { Payment, UserRole } from '@/types/lms';
export const isAcademicRole = (role: string): role is UserRole => ['admin','professor','aluno'].includes(role);
export const summarizePayments = (payments: Payment[]) => ({
  paidCount: payments.filter(p=>p.status==='paid').length,
  pendingCount: payments.filter(p=>p.status==='pending').length,
  paid: payments.filter(p=>p.status==='paid').reduce((sum,p)=>sum+p.amount,0),
  owed: payments.filter(p=>p.status==='pending').reduce((sum,p)=>sum+p.amount,0),
});
