import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { z } from 'npm:zod@3';
import { isSchoolAdminEmail, schoolSetupValidationMessage } from '../_shared/school-admin-email.ts';
import { schoolCredentialProvided, SCHOOL_EMAIL_CONFIRMED } from '../_shared/school-credentials.ts';

const json = (data: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });

function constantTimeEqual(left: string, right: string): boolean {
  if (left.length !== right.length) return false;
  let mismatch = 0;
  for (let i = 0; i < left.length; i += 1) {
    mismatch |= left.charCodeAt(i) ^ right.charCodeAt(i);
  }
  return mismatch === 0;
}

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254).refine(isSchoolAdminEmail, 'Use o e-mail confirmado do administrador.'),
  password: z.string().refine(schoolCredentialProvided),
  bootstrapSecret: z.string().refine(schoolCredentialProvided),
}).strict();

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return json({ error: 'Método não permitido.' }, 405);

  try {
    const configuredSecret = Deno.env.get('ACADEMY_BOOTSTRAP_SECRET') ?? '';
    if (!schoolCredentialProvided(configuredSecret)) {
      return json({ error: 'A configuração inicial do administrador ainda não foi habilitada pelo responsável técnico.' }, 503);
    }

    const parsed = schema.safeParse(await req.json());
    if (!parsed.success) {
      return json({ error: schoolSetupValidationMessage(parsed.error.issues) }, 400);
    }
    if (!constantTimeEqual(parsed.data.bootstrapSecret, configuredSecret)) {
      return json({ error: 'Chave de configuração inválida.' }, 401);
    }

    const url = Deno.env.get('SUPABASE_URL');
    const serviceRole = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    if (!url || !serviceRole) {
      return json({ error: 'O servidor não está configurado para criar o administrador.' }, 503);
    }

    const admin = createClient(url, serviceRole, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { data: existingAdmins, error: adminCheckError } = await admin
      .from('user_roles')
      .select('user_id')
      .eq('role', 'admin')
      .limit(1);

    if (adminCheckError) return json({ error: 'Não foi possível verificar a configuração administrativa.' }, 500);
    if (existingAdmins?.length) {
      return json({ error: 'O Academy já possui um administrador. O primeiro acesso não pode ser executado novamente.' }, 409);
    }

    const email = parsed.data.email.toLowerCase();
    const { data: created, error: createError } = await admin.auth.admin.createUser({
      email,
      password: parsed.data.password,
      email_confirm: SCHOOL_EMAIL_CONFIRMED,
      user_metadata: { name: parsed.data.name },
    });

    if (createError || !created.user) {
      return json({ error: createError?.message || 'Não foi possível criar a conta administrativa.' }, 400);
    }

    const userId = created.user.id;
    const { error: profileError } = await admin.from('profiles').upsert({
      id: userId,
      name: parsed.data.name,
      email,
    });

    if (profileError) {
      await admin.auth.admin.deleteUser(userId);
      return json({ error: 'A conta não pôde receber o perfil escolar. Nenhuma conta parcial foi mantida.' }, 500);
    }

    const { error: roleError } = await admin.from('user_roles').upsert(
      { user_id: userId, role: 'admin' },
      { onConflict: 'user_id,role' },
    );

    if (roleError) {
      await admin.auth.admin.deleteUser(userId);
      return json({ error: 'A conta não pôde receber o papel de administrador. Nenhuma conta parcial foi mantida.' }, 500);
    }

    return json({ ok: true, message: 'Administrador criado. Entre com seu e-mail e senha.' });
  } catch {
    return json({ error: 'Não foi possível concluir a configuração inicial.' }, 500);
  }
});
