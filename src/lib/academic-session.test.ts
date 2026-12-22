import { beforeEach, describe, expect, it, vi } from 'vitest';
import { User } from '@/types/lms';
import { supabase } from '@/integrations/supabase/client';
import { invokeAcademicFunction, resolveAcademicUser, SCHOOL_LOGIN_REQUIRED } from './academic-session';

vi.mock('@/integrations/supabase/client', () => ({
  supabase: { auth: { getSession: vi.fn() }, functions: { invoke: vi.fn() } },
}));

const admin = { id: 'admin-id', role: 'admin' } as User;
const seller = { id: 'seller-id', role: 'vendedor' } as User;

describe('sessão escolar real', () => {
  beforeEach(() => vi.clearAllMocks());

  it('não aceita administrador local sem autenticação da escola', () => {
    expect(resolveAcademicUser([admin], null, admin)).toBeNull();
    expect(resolveAcademicUser([admin], 'another-id', admin)).toBeNull();
  });

  it('aceita o perfil escolar vinculado à sessão real', () => {
    expect(resolveAcademicUser([admin], admin.id, null)).toBe(admin);
  });

  it('preserva o acesso legado do vendedor', () => {
    expect(resolveAcademicUser([], null, seller)).toBe(seller);
  });

  it('não envia cadastro sem sessão autenticada', async () => {
    vi.mocked(supabase.auth.getSession).mockResolvedValue({ data: { session: null }, error: null });
    await expect(invokeAcademicFunction('admin-create-user', {})).rejects.toThrow(SCHOOL_LOGIN_REQUIRED);
    expect(supabase.functions.invoke).not.toHaveBeenCalled();
  });

  it('envia a sessão atual no cadastro escolar', async () => {
    vi.mocked(supabase.auth.getSession).mockResolvedValue({ data: { session: { access_token: 'test-session' } }, error: null } as any);
    vi.mocked(supabase.functions.invoke).mockResolvedValue({ data: { ok: true }, error: null });
    await expect(invokeAcademicFunction('admin-create-user', { name: 'Teste' })).resolves.toEqual({ ok: true });
    expect(supabase.functions.invoke).toHaveBeenCalledWith('admin-create-user', {
      body: { name: 'Teste' }, headers: { Authorization: 'Bearer test-session' },
    });
  });

  it('orienta novo login se o servidor recusar a sessão', async () => {
    vi.mocked(supabase.auth.getSession).mockResolvedValue({ data: { session: { access_token: 'expired-test-session' } }, error: null } as any);
    vi.mocked(supabase.functions.invoke).mockResolvedValue({ data: null, error: { context: { status: 401 } } } as any);
    await expect(invokeAcademicFunction('admin-create-user', {})).rejects.toThrow(SCHOOL_LOGIN_REQUIRED);
  });
});