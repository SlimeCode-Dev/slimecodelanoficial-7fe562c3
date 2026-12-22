import { describe, expect, it } from 'vitest';
import { isSchoolAdminEmail, schoolSetupValidationMessage } from '../../supabase/functions/_shared/school-admin-email';

describe('primeiro administrador da escola', () => {
  it('permite apenas o e-mail confirmado pelo responsável', () => {
    expect(isSchoolAdminEmail('admslimecode@proton.me')).toBe(true);
    expect(isSchoolAdminEmail(' ADMSLIMECODE@proton.me ')).toBe(true);
    expect(isSchoolAdminEmail('outra-conta@example.com')).toBe(false);
    expect(isSchoolAdminEmail('admslimecode@gmail.com')).toBe(false);
  });
  it('explica a restrição de e-mail em vez de pedir todos os dados novamente', () => {
    expect(schoolSetupValidationMessage([{ path: ['email'] }])).toBe('No primeiro acesso, use o e-mail administrativo confirmado: admslimecode@proton.me.');
  });
  it('identifica campos ausentes sem revelar credenciais', () => {
    expect(schoolSetupValidationMessage([{ path: ['name'] }])).toContain('nome do administrador');
    expect(schoolSetupValidationMessage([{ path: ['password'] }])).toBe('Informe a senha do administrador.');
    expect(schoolSetupValidationMessage([{ path: ['bootstrapSecret'] }])).toBe('Informe a chave de configuração salva.');
  });
});