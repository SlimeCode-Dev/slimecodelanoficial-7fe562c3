import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { z } from 'npm:zod@3';
import { creationPasswordAllowed, SCHOOL_EMAIL_CONFIRMED } from '../_shared/school-credentials.ts';

const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
const SERVICE_ROLE = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const ANON = Deno.env.get('SUPABASE_PUBLISHABLE_KEY') ?? Deno.env.get('SUPABASE_ANON_KEY')!;

const ROLES = ['admin', 'professor', 'aluno', 'vendedor', 'cliente'];
const BOOTSTRAP_SELLER_EMAIL = 'vendas@code.com';

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  try {
    // Verify caller is an admin
    const authHeader = req.headers.get('Authorization') ?? '';
    const caller = createClient(SUPABASE_URL, ANON, { global: { headers: { Authorization: authHeader } } });
    const { data: userData, error: userErr } = await caller.auth.getUser();
    if (userErr || !userData.user) {
      return new Response(JSON.stringify({ error: 'unauthorized' }), { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }
    const schema = z.object({ email:z.string().trim().email(), password:z.string(), name:z.string().trim().min(1), role:z.enum(['admin','professor','aluno','vendedor','cliente']), cpf:z.string().optional(), phone:z.string().optional(), address:z.string().optional(), turmaId:z.union([z.string().uuid(),z.literal('')]).optional(), turmaIds:z.array(z.string().uuid()).optional(), enrollmentDate:z.string().optional(), courseStartDate:z.string().optional(), courseEndDate:z.string().optional(), monthlyFee:z.number().positive().max(100000).optional() }).refine(body => creationPasswordAllowed(body.password, body.role));
    const parsed = schema.safeParse(await req.json());
    if (!parsed.success) return new Response(JSON.stringify({error:'Verifique o e-mail, a senha e os dados do cadastro.'}), {status:400,headers:{...corsHeaders,'Content-Type':'application/json'}});
    const body = parsed.data;
    const { email, password, name, role, cpf, phone, address, turmaId, turmaIds, enrollmentDate, courseStartDate, courseEndDate, monthlyFee } = body;
    if (!email || !password || !name || !role || !ROLES.includes(role)) {
      return new Response(JSON.stringify({ error: 'invalid input' }), { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }

    const { data: callerRoles, error: rolesErr } = await caller
      .from('user_roles')
      .select('role')
      .eq('user_id', userData.user.id)
      .in('role', ['admin', 'vendedor']);
    if (rolesErr) {
      return new Response(JSON.stringify({ error: rolesErr.message }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }
    const callerRoleSet = new Set((callerRoles || []).map((r) => r.role));
    const isAdmin = callerRoleSet.has('admin');
    const isVendedor = callerRoleSet.has('vendedor');

    // admins podem criar qualquer papel; vendedores só podem criar clientes
    if (!isAdmin && !(isVendedor && role === 'cliente')) {
      return new Response(JSON.stringify({ error: 'forbidden' }), { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }

    const admin = createClient(SUPABASE_URL, SERVICE_ROLE, {auth:{persistSession:false,autoRefreshToken:false}});
    const { data: created, error: createErr } = await admin.auth.admin.createUser({
      email, password, email_confirm: SCHOOL_EMAIL_CONFIRMED, user_metadata: { name },
    });
    if (createErr) {
      return new Response(JSON.stringify({ error: createErr.message }), { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }
    const userId = created.user.id;

    const profile = {
      id: userId, name, email,
      cpf: cpf ?? null, phone: phone ?? null, address: address ?? null,
      turma_id: turmaId || null, turma_ids: turmaIds ?? [],
      enrollment_date: enrollmentDate || null,
      course_start_date: courseStartDate || null,
      course_end_date: courseEndDate || null,
    };
    // monthly_fee existe após a migration; sem ela, o valor vive nas mensalidades.
    let { error: profileErr } = await admin.from('profiles').upsert(
      monthlyFee != null ? { ...profile, monthly_fee: monthlyFee } : profile,
    );
    if (profileErr && monthlyFee != null) {
      ({ error: profileErr } = await admin.from('profiles').upsert(profile));
    }
    if (profileErr) {
      await admin.auth.admin.deleteUser(userId);
      return new Response(JSON.stringify({ error: profileErr.message }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }
    const { error: roleErr } = await admin.from('user_roles').upsert({ user_id: userId, role }, { onConflict: 'user_id,role' });
    if (roleErr) {
      await admin.auth.admin.deleteUser(userId);
      return new Response(JSON.stringify({ error: roleErr.message }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }

    // Mensalidades do período do curso, no valor configurado para o aluno
    if (role === 'aluno') {
      const monthOf = (d?: string) => { const m = /^(\d{4})-(\d{2})/.exec(d || ''); return m && +m[2] >= 1 && +m[2] <= 12 ? `${m[1]}-${m[2]}` : null; };
      const start = monthOf(courseStartDate), end = monthOf(courseEndDate);
      const months: string[] = [];
      if (start && end && end >= start) {
        let [y, m] = start.split('-').map(Number);
        const [endY, endM] = end.split('-').map(Number);
        while ((y < endY || (y === endY && m <= endM)) && months.length <= 240) {
          months.push(`${y}-${String(m).padStart(2, '0')}`);
          if (++m > 12) { m = 1; y++; }
        }
      }
      if (months.length) {
        const amount = monthlyFee ?? 299.9;
        const payments = months.map((month) => ({ student_id: userId, month, amount, status: 'pending' }));
        const { error: paymentError } = await admin.from('payments').insert(payments);
        if (paymentError) { await admin.auth.admin.deleteUser(userId); return new Response(JSON.stringify({error:paymentError.message}),{status:500,headers:{...corsHeaders,'Content-Type':'application/json'}}); }
      }
    }

    return new Response(JSON.stringify({ ok: true, id: userId }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  }
});
