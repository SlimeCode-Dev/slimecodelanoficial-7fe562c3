import { describe, expect, it } from 'vitest';
import { isSchoolAdminEmail } from '../../supabase/functions/_shared/school-admin-email';

describe('primeiro administrador da escola', () => {
  it('permite apenas o e-mail confirmado pelo responsável', () => {
    expect(isSchoolAdminEmail('admslimecode@gmail.com')).toBe(true);
    expect(isSchoolAdminEmail(' ADMSLIMECODE@gmail.com ')).toBe(true);
    expect(isSchoolAdminEmail('outra-conta@example.com')).toBe(false);
  });
});