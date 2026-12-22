import { supabase } from '@/integrations/supabase/client';
import { User } from '@/types/lms';
import { isAcademicRole } from './academic';

export const SCHOOL_LOGIN_REQUIRED = 'Sua sessão escolar não está válida. Entre com uma conta real da escola. Se ainda não criou o administrador, use “Configurar admin” na tela de login.';

export function resolveAcademicUser(users: User[], authUserId: string | null, legacyUser: User | null): User | null {
  const schoolUser = authUserId ? users.find(user => user.id === authUserId && isAcademicRole(user.role)) : null;
  return schoolUser || (legacyUser?.role === 'vendedor' ? legacyUser : null);
}

export async function invokeAcademicFunction(name: string, body: object) {
  // getSession refreshes expired sessions; never send a publishable key as a user identity.
  const { data: { session }, error: sessionError } = await supabase.auth.getSession();
  if (sessionError || !session?.access_token) throw new Error(SCHOOL_LOGIN_REQUIRED);

  const { data, error } = await supabase.functions.invoke(name, {
    body,
    headers: { Authorization: `Bearer ${session.access_token}` },
  });
  if (error) {
    const response = (error as { context?: Response }).context;
    if (response?.status === 401) throw new Error(SCHOOL_LOGIN_REQUIRED);
    const detail = await response?.json?.().catch(() => null);
    throw new Error(detail?.error || 'Não foi possível salvar. Verifique seu acesso e tente novamente.');
  }
  if (data?.error) throw new Error(data.error);
  return data;
}