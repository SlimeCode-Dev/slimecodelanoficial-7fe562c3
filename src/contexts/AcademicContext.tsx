import { useEffect, useState, ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { LMSContext, useLMS, LMSContextType } from './LMSContext';
import { User, UserRole, LMSData, Payment, Turma, Material, StudentSubmission, Announcement, AttendanceRecord, MaterialProgress } from '@/types/lms';
import { isAcademicRole } from '@/lib/academic';

const optional = (value: string | undefined) => value || null;
const userFromRow = (p: any, role: UserRole): User => ({ id: p.id, name: p.name, email: p.email || '', password: '', role, cpf: p.cpf || undefined, phone: p.phone || undefined, address: p.address || undefined, turmaId: p.turma_id || undefined, turmaIds: p.turma_ids || [], createdAt: p.created_at, enrollmentDate: p.enrollment_date || undefined, courseStartDate: p.course_start_date || undefined, courseEndDate: p.course_end_date || undefined });


async function rows(table: any) {
  const result: any[] = [];
  for (let offset = 0;;) {
    const { data, error } = await supabase.from(table).select('*').order('id').range(offset, offset + 499);
    if (error) throw error;
    if (!data?.length) return result;
    result.push(...data); offset += data.length;
  }
}
async function invoke(name: string, body: object) {
  const { data, error } = await supabase.functions.invoke(name, { body });
  if (error) {
    const detail = await (error as any).context?.json?.().catch(() => null);
    throw new Error(detail?.error || 'Não foi possível salvar. Verifique seu acesso e tente novamente.');
  }
  if (data?.error) throw new Error(data.error);
  return data;
}

export function AcademicProvider({ children }: { children: ReactNode }) {
  const legacy = useLMS();
  const location = useLocation();
  const client = useQueryClient();
  const [authUser, setAuthUser] = useState<string | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const isLan = location.pathname.startsWith('/vendedor');
  useEffect(() => {
    let alive = true;
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      // The session is supplied by Auth; avoid making another Auth request while
      // the listener lock is active.
      queueMicrotask(() => {
        if (alive) {
          setAuthUser(session?.user?.id || null);
          setAuthReady(true);
        }
      });
    });

    supabase.auth.getUser()
      .then(({ data, error }) => {
        if (!alive) return;
        setAuthUser(error ? null : data.user?.id || null);
        setAuthReady(true);
      })
      .catch(() => {
        // A network hiccup must not leave the whole application on a spinner.
        if (alive) {
          setAuthUser(null);
          setAuthReady(true);
        }
      });

    return () => {
      alive = false;
      subscription.unsubscribe();
    };
  }, []);

  const school = useQuery({ queryKey: ['academic', authUser], enabled: !!authUser, queryFn: async () => {
    const [profiles, roles, turmas, payments, materials, submissions, announcements, attendance, progress] = await Promise.all(['profiles','user_roles','turmas','payments','materials','submissions','announcements','attendance_records','material_progress'].map(rows));
    return {
      users: profiles.flatMap(p => { const role = roles.find(r => r.user_id === p.id && isAcademicRole(r.role))?.role; return role ? [{...userFromRow(p, role), ...(role === 'professor' ? {turmaIds:turmas.filter(t=>t.professor_id===p.id).map(t=>t.id)}:{})}] : []; }),
      turmas: turmas.map(t => ({ id: t.id, name: t.name, description: t.description || '', professorId: t.professor_id || '', createdAt: t.created_at })),
      payments: payments.map(p => ({ id: p.id, studentId: p.student_id, month: p.month, amount: Number(p.amount), status: p.status, paidAt: p.paid_at || undefined })),
      materials: materials.map(m => ({ id:m.id, turmaId:m.turma_id, professorId:m.professor_id, title:m.title, type:m.type, fileName:m.file_name, fileType:m.file_type, fileData:m.file_data, videoUrl:m.video_url, uploadedAt:m.uploaded_at })),
      submissions: submissions.map(s => ({ id:s.id, studentId:s.student_id, turmaId:s.turma_id, fileName:s.file_name, fileType:s.file_type, fileData:s.file_data, submittedAt:s.submitted_at, status:s.status })),
      announcements: announcements.map(a => ({ id:a.id, title:a.title, content:a.content, authorId:a.author_id, turmaId:a.turma_id, createdAt:a.created_at })),
      attendanceRecords: attendance.map(a => ({ id:a.id, turmaId:a.turma_id, date:a.date, professorId:a.professor_id, records:a.records, createdAt:a.created_at })),
      materialProgress: progress.map(p => ({ id:p.id, studentId:p.student_id, materialId:p.material_id, completedAt:p.completed_at })),
    } as Pick<LMSData,'users'|'turmas'|'payments'|'materials'|'submissions'|'announcements'|'attendanceRecords'|'materialProgress'>;
  }});
  const demoAccessEnabled = import.meta.env.DEV && import.meta.env.VITE_ENABLE_ACADEMY_DEMO_ACCESS === 'true';
  const demoUser = demoAccessEnabled && !authUser && legacy.currentUser && isAcademicRole(legacy.currentUser.role)
    ? legacy.currentUser
    : null;
  const d = demoUser
    ? legacy
    : school.data || { users: [], turmas: [], payments: [], materials: [], submissions: [], announcements: [], attendanceRecords: [], materialProgress: [] };
  const currentUser = d.users.find(u => u.id === authUser) || demoUser || (legacy.currentUser?.role === 'vendedor' ? legacy.currentUser : null);
  const refresh = () => client.invalidateQueries({ queryKey: ['academic'] });
  const save = async (request: PromiseLike<any>) => {
    const { error } = await request;
    if (error) { toast.error('Não foi possível salvar: ' + error.message); throw error; }
    await refresh();
  };
  // Legacy buttons need non-throwing handlers; dialogs explicitly await user saves.
  const action = (fn: (...args: any[]) => Promise<any>) => (...args: any[]) => { void fn(...args).catch(() => {}); };
  const addUser = async (user: Omit<User,'id'|'createdAt'>) => { await invoke('admin-create-user', user); await refresh(); };
  const updateUser = async (id: string, user: Partial<User>) => { await invoke('academic-update-user', { userId: id, ...user }); await refresh(); };
  const deleteUser = action(async (id: string) => { await invoke('admin-delete-user', { userId: id }); await refresh(); });
  const addPayment = action((p: Omit<Payment,'id'>) => save(supabase.from('payments').insert({ student_id:p.studentId, month:p.month, amount:p.amount, status:p.status, paid_at:optional(p.paidAt) })));
  const updatePayment = action((id: string, p: Partial<Payment>) => save(supabase.from('payments').update({ ...(p.month !== undefined ? {month:p.month}:{}), ...(p.amount !== undefined ? {amount:p.amount}:{}), ...(p.status !== undefined ? {status:p.status}:{}), ...(p.status === 'pending' ? {paid_at:null} : p.paidAt ? {paid_at:p.paidAt}:{}) }).eq('id',id)));
  const markPaymentAsPaid = (id: string) => updatePayment(id,{ status:'paid', paidAt:new Date().toISOString() });
  const markPaymentAsPending = (id: string) => updatePayment(id,{ status:'pending' });
  const addTurma = action((t: Omit<Turma,'id'|'createdAt'>) => save(supabase.from('turmas').insert({ name:t.name, description:t.description, professor_id:optional(t.professorId) })));
  const updateTurma = action((id: string,t: Partial<Turma>) => save(supabase.from('turmas').update({ ...(t.name !== undefined ? {name:t.name}:{}), ...(t.description !== undefined ? {description:t.description}:{}), ...(t.professorId !== undefined ? {professor_id:optional(t.professorId)}:{}) }).eq('id',id)));
  const addMaterial = action((m: Omit<Material,'id'|'uploadedAt'>) => save(supabase.from('materials').insert({ title:m.title,type:m.type,turma_id:optional(m.turmaId),professor_id:authUser,file_name:m.fileName,file_type:m.fileType,file_data:m.fileData,video_url:m.videoUrl })));
  const addSubmission = action((s: Omit<StudentSubmission,'id'|'submittedAt'|'status'>) => save(supabase.from('submissions').insert({ student_id:authUser,turma_id:optional(s.turmaId),file_name:s.fileName,file_type:s.fileType,file_data:s.fileData })));
  const addAnnouncement = action((a: Omit<Announcement,'id'|'createdAt'>) => save(supabase.from('announcements').insert({ title:a.title,content:a.content,author_id:authUser,turma_id:optional(a.turmaId) })));
  const addAttendanceRecord = action((a: Omit<AttendanceRecord,'id'|'createdAt'>) => { const existing = d.attendanceRecords.find(r=>r.turmaId===a.turmaId&&r.date===a.date); const record = { turma_id:a.turmaId,date:a.date,professor_id:authUser,records:a.records }; return save(existing ? supabase.from('attendance_records').update(record).eq('id',existing.id) : supabase.from('attendance_records').insert(record)); });
  const toggleMaterialProgress = action((studentId: string,materialId: string) => { const p=d.materialProgress.find(p=>p.studentId===studentId&&p.materialId===materialId); return save(p ? supabase.from('material_progress').delete().eq('id',p.id) : supabase.from('material_progress').insert({ student_id:authUser,material_id:materialId })); });
  const loginByCredentials = async (email: string, password: string) => {
    const normalizedEmail = email.trim().toLowerCase();
    const seller = legacy.users.find(
      u => u.role === 'vendedor' && u.email.toLowerCase() === normalizedEmail
    );
    if (seller) {
      return { ...await legacy.loginByCredentials(normalizedEmail, password), role: 'vendedor' };
    }

    // The seeded local accounts are available only in Vite development mode
    // when the explicit demo flag is enabled. Production always uses Supabase Auth.
    if (demoAccessEnabled) {
      const demoAccount = legacy.users.find(
        u => isAcademicRole(u.role)
          && u.email.toLowerCase() === normalizedEmail
          && u.password === password
      );
      if (demoAccount) {
        // Do not leave a previous real Supabase session active while using a
        // local demo identity.
        await supabase.auth.signOut();
        setAuthUser(null);
        client.removeQueries({ queryKey: ['academic'] });
        const result = await legacy.loginByCredentials(normalizedEmail, password);
        return { ...result, role: result.success ? demoAccount.role : undefined };
      }
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: normalizedEmail,
      password,
    });
    if (error || !data.user) {
      return {
        success: false,
        error: 'E-mail ou senha inválidos. Use uma conta cadastrada no Academy.',
      };
    }

    const userId = data.user.id;
    const [{ data: roles, error: roleError }, { data: profile, error: profileError }] = await Promise.all([
      supabase.from('user_roles').select('role').eq('user_id', userId),
      supabase.from('profiles').select('id').eq('id', userId).maybeSingle(),
    ]);

    if (roleError || profileError) {
      await supabase.auth.signOut();
      return {
        success: false,
        error: 'Não foi possível validar seu cadastro escolar. Tente novamente ou contate o administrador.',
      };
    }

    const role = roles?.find(r => isAcademicRole(r.role))?.role;
    if (!role) {
      await supabase.auth.signOut();
      return {
        success: false,
        error: 'Esta conta não possui uma função no Academy. Peça ao administrador para verificar seu cadastro.',
      };
    }

    // The Auth trigger normally creates this row. Repair older accounts that
    // have a valid school role but are missing their profile, so the protected
    // routes can resolve the logged-in user.
    if (!profile) {
      const profileName = typeof data.user.user_metadata?.name === 'string'
        ? data.user.user_metadata.name
        : normalizedEmail;
      const { error: createProfileError } = await supabase.from('profiles').insert({
        id: userId,
        name: profileName,
        email: data.user.email || normalizedEmail,
      });
      if (createProfileError) {
        await supabase.auth.signOut();
        return {
          success: false,
          error: 'Sua conta foi autenticada, mas o perfil escolar não pôde ser recuperado. Contate o administrador.',
        };
      }
    }

    setAuthUser(userId);
    await refresh();
    return { success: true, role };
  };
  const logout = () => { legacy.logout(); setAuthUser(null); client.removeQueries({queryKey:['academic']}); void supabase.auth.signOut(); };
  const shared = { currentUser, isInitialized:legacy.isInitialized&&authReady&&(!authUser||!school.isPending), loginByCredentials,logout };
  const value: LMSContextType = isLan ? { ...legacy,...shared } as any : {
    ...legacy,...shared,...d,addUser,updateUser,deleteUser,addTurma,updateTurma,
    deleteTurma:action((id:string)=>save(supabase.from('turmas').delete().eq('id',id))),
    addMaterial,deleteMaterial:action((id:string)=>save(supabase.from('materials').delete().eq('id',id))),
    addSubmission,updateSubmission:action((id:string,s:Partial<StudentSubmission>)=>save(supabase.from('submissions').update({status:s.status}).eq('id',id))),
    addPayment,updatePayment,markPaymentAsPaid,markPaymentAsPending,deletePayment:action((id:string)=>save(supabase.from('payments').delete().eq('id',id))),
    generate2026Payments:action(async (studentId:string)=>{ const missing=Array.from({length:12},(_,i)=>`2026-${String(i+1).padStart(2,'0')}`).filter(m=>!d.payments.some(p=>p.studentId===studentId&&p.month===m)); if(missing.length) await save(supabase.from('payments').insert(missing.map(month=>({student_id:studentId,month,amount:299.90,status:'pending'})))); }),
    addAnnouncement,deleteAnnouncement:action((id:string)=>save(supabase.from('announcements').delete().eq('id',id))),addAttendanceRecord,toggleMaterialProgress,
    getStudentsByTurma:(id)=>d.users.filter(u=>u.role==='aluno'&&u.turmaId===id),
    getMaterialsByTurma:(id)=>d.materials.filter(m=>m.turmaId===id),getSubmissionsByTurma:(id)=>d.submissions.filter(s=>s.turmaId===id),
    getPaymentsByStudent:(id)=>d.payments.filter(p=>p.studentId===id),getTurmaById:(id)=>d.turmas.find(t=>t.id===id),getUserById:(id)=>d.users.find(u=>u.id===id),
    getTurmasByProfessor:(id)=>d.turmas.filter(t=>t.professorId===id),getAttendanceByTurmaAndDate:(id,date)=>d.attendanceRecords.find(a=>a.turmaId===id&&a.date===date),getAttendanceByTurma:(id)=>d.attendanceRecords.filter(a=>a.turmaId===id),
    getStudentAttendance:(id)=>d.attendanceRecords.flatMap(a=>a.records.filter(r=>r.studentId===id).map(r=>({date:a.date,present:r.present,note:r.note,turmaId:a.turmaId}))),getStudentProgress:(id)=>d.materialProgress.filter(p=>p.studentId===id),
  } as any;
  return <LMSContext.Provider value={value}>{school.isError && !isLan && <div role="alert" className="p-4 text-destructive">Não foi possível carregar os dados da escola. <button onClick={()=>void refresh()}>Tentar novamente</button></div>}{children}</LMSContext.Provider>;
}
