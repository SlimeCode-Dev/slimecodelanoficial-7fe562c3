import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { z } from 'npm:zod@3';
const schema=z.object({userId:z.string().uuid(),name:z.string().trim().min(1).optional(),email:z.string().email().optional(),password:z.string().optional(),role:z.enum(['admin','professor','aluno']).optional(),cpf:z.string().optional(),turmaId:z.union([z.string().uuid(),z.literal('')]).optional(),turmaIds:z.array(z.string().uuid()).optional(),courseStartDate:z.string().optional(),courseEndDate:z.string().optional(),monthlyFee:z.number().positive().max(100000).optional()});
const json=(data:object,status=200)=>new Response(JSON.stringify(data),{status,headers:{...corsHeaders,'Content-Type':'application/json'}});
Deno.serve(async req=>{
 if(req.method==='OPTIONS')return new Response('ok',{headers:corsHeaders});
 try{
  const url=Deno.env.get('SUPABASE_URL')!;
  const caller=createClient(url,Deno.env.get('SUPABASE_PUBLISHABLE_KEY')??Deno.env.get('SUPABASE_ANON_KEY')!,{global:{headers:{Authorization:req.headers.get('Authorization')||''}}});
  const {data,error}=await caller.auth.getUser();if(error||!data.user)return json({error:'Faça login novamente.'},401);
  const {data:adminRole}=await caller.rpc('is_admin',{_user_id:data.user.id});if(!adminRole)return json({error:'Somente administradores podem alterar usuários.'},403);
  const parsed=schema.safeParse(await req.json());if(!parsed.success)return json({error:'Verifique os dados do cadastro.'},400);
  const u=parsed.data;
  const admin=createClient(url,Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,{auth:{persistSession:false,autoRefreshToken:false}});
  const {data:targetRoles}=await admin.from('user_roles').select('role').eq('user_id',u.userId);
  if(!targetRoles?.some(r=>['admin','professor','aluno'].includes(r.role)))return json({error:'Este usuário não pertence à escola.'},400);
  if(u.userId===data.user.id&&u.role&&u.role!=='admin')return json({error:'Você não pode remover seu próprio acesso de administrador.'},400);
  if(u.email||u.password){const {error:e}=await admin.auth.admin.updateUserById(u.userId,{...(u.email?{email:u.email}:{}),...(u.password?{password:u.password}:{})});if(e)return json({error:e.message},400);}
  const fields=Object.fromEntries(Object.entries({name:u.name,email:u.email,cpf:u.cpf,turma_id:u.turmaId===undefined?undefined:u.turmaId||null,turma_ids:u.turmaIds,course_start_date:u.courseStartDate===undefined?undefined:u.courseStartDate||null,course_end_date:u.courseEndDate===undefined?undefined:u.courseEndDate||null}).filter(([,v])=>v!==undefined));
  if(Object.keys(fields).length||u.monthlyFee!==undefined){
    // monthly_fee existe após a migration; sem ela, o valor vive nas mensalidades pendentes.
    let {error:e}=await admin.from('profiles').update(u.monthlyFee!==undefined?{...fields,monthly_fee:u.monthlyFee}:fields).eq('id',u.userId);
    if(e&&u.monthlyFee!==undefined&&Object.keys(fields).length){({error:e}=await admin.from('profiles').update(fields).eq('id',u.userId));}
    else if(e&&u.monthlyFee!==undefined){e=null;}
    if(e)return json({error:e.message},400);
  }
  if(u.role){const {error:e}=await admin.from('user_roles').delete().eq('user_id',u.userId).in('role',['admin','professor','aluno']);if(e)return json({error:e.message},400);const {error:r}=await admin.from('user_roles').insert({user_id:u.userId,role:u.role});if(r)return json({error:r.message},400);}
  if(u.turmaIds){const {error:e}=await admin.from('turmas').update({professor_id:null}).eq('professor_id',u.userId);if(e)return json({error:e.message},400);if(u.turmaIds.length){const {error:e}=await admin.from('turmas').update({professor_id:u.userId}).in('id',u.turmaIds);if(e)return json({error:e.message},400);}}
  return json({ok:true});
 }catch{return json({error:'Não foi possível atualizar o usuário.'},500);}
});
