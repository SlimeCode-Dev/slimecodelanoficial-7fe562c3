import { describe, expect, it } from 'vitest';
import { creationPasswordAllowed, schoolCredentialProvided, SCHOOL_EMAIL_CONFIRMED } from '../../supabase/functions/_shared/school-credentials';

describe('cadastros simples da escola', () => {
  it('não impõe tamanho à chave escolhida, mas exige uma chave', () => {
    expect(schoolCredentialProvided('x')).toBe(true);
    expect(schoolCredentialProvided('x'.repeat(300))).toBe(true);
    expect(schoolCredentialProvided('')).toBe(false);
  });
  it('não impõe tamanho adicional às senhas escolares', () => {
    for (const role of ['admin', 'professor', 'aluno']) {
      expect(creationPasswordAllowed('x', role)).toBe(true);
      expect(creationPasswordAllowed('x'.repeat(200), role)).toBe(true);
      expect(creationPasswordAllowed('', role)).toBe(false);
    }
  });
  it('cria contas sem aguardar confirmação por e-mail', () => {
    expect(SCHOOL_EMAIL_CONFIRMED).toBe(true);
  });
  it('preserva a regra existente de senha da lan house', () => {
    for (const role of ['vendedor', 'cliente']) {
      expect(creationPasswordAllowed('12345', role)).toBe(false);
      expect(creationPasswordAllowed('123456', role)).toBe(true);
    }
  });
});