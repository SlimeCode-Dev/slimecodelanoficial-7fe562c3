import { describe,it,expect } from 'vitest';
import { isAcademicRole,summarizePayments } from './academic';
describe('separação acadêmica',()=>{
 it('clientes e vendedores não aparecem como usuários da escola',()=>{expect(['admin','professor','aluno','vendedor','cliente'].filter(isAcademicRole)).toEqual(['admin','professor','aluno']);});
 it('conta parcelas pagas e soma apenas as pendentes na dívida',()=>{expect(summarizePayments([{id:'1',studentId:'a',month:'2026-01',amount:100,status:'paid'},{id:'2',studentId:'a',month:'2026-02',amount:150,status:'pending'},{id:'3',studentId:'a',month:'2026-03',amount:200,status:'paid'}])).toEqual({paidCount:2,pendingCount:1,paid:300,owed:150});});
});
