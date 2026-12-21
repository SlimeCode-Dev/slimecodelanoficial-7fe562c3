-- Restrict Academy data to the signed-in user's school role and class membership.
-- This migration intentionally does not reference or modify any LAN House/Game House table.

CREATE OR REPLACE FUNCTION public.academic_is_teacher_of_turma(_turma_id UUID)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT _turma_id IS NOT NULL
    AND public.has_role(auth.uid(), 'professor'::public.app_role)
    AND EXISTS (
      SELECT 1
      FROM public.turmas t
      WHERE t.id = _turma_id
        AND t.professor_id = auth.uid()
    );
$$;

CREATE OR REPLACE FUNCTION public.academic_is_student_in_turma(_turma_id UUID)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT _turma_id IS NOT NULL
    AND public.has_role(auth.uid(), 'aluno'::public.app_role)
    AND EXISTS (
      SELECT 1
      FROM public.profiles p
      WHERE p.id = auth.uid()
        AND (
          p.turma_id = _turma_id
          OR _turma_id = ANY(COALESCE(p.turma_ids, ARRAY[]::UUID[]))
        )
    );
$$;

CREATE OR REPLACE FUNCTION public.academic_profile_in_teacher_classes(_profile_id UUID)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT public.has_role(auth.uid(), 'professor'::public.app_role)
    AND EXISTS (
      SELECT 1
      FROM public.profiles p
      JOIN public.turmas t
        ON (
          t.id = p.turma_id
          OR t.id = ANY(COALESCE(p.turma_ids, ARRAY[]::UUID[]))
        )
      WHERE p.id = _profile_id
        AND t.professor_id = auth.uid()
    );
$$;

CREATE OR REPLACE FUNCTION public.academic_profile_is_my_teacher(_profile_id UUID)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT public.has_role(auth.uid(), 'aluno'::public.app_role)
    AND EXISTS (
      SELECT 1
      FROM public.profiles me
      JOIN public.turmas t
        ON (
          t.id = me.turma_id
          OR t.id = ANY(COALESCE(me.turma_ids, ARRAY[]::UUID[]))
        )
      WHERE me.id = auth.uid()
        AND t.professor_id = _profile_id
    );
$$;

CREATE OR REPLACE FUNCTION public.academic_is_teacher_of_material(_material_id UUID)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $fn$
  SELECT public.has_role(auth.uid(), 'professor'::public.app_role)
    AND EXISTS (
      SELECT 1
      FROM public.materials m
      LEFT JOIN public.turmas t ON t.id = m.turma_id
      WHERE m.id = _material_id
        AND (m.professor_id = auth.uid() OR t.professor_id = auth.uid())
    );
$fn$;

CREATE OR REPLACE FUNCTION public.academic_is_student_of_material(_material_id UUID)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $fn$
  SELECT public.has_role(auth.uid(), 'aluno'::public.app_role)
    AND EXISTS (
      SELECT 1
      FROM public.materials m
      JOIN public.profiles p ON p.id = auth.uid()
      WHERE m.id = _material_id
        AND (
          m.turma_id = p.turma_id
          OR m.turma_id = ANY(COALESCE(p.turma_ids, ARRAY[]::UUID[]))
        )
    );
$fn$;

REVOKE ALL ON FUNCTION public.academic_is_teacher_of_turma(UUID) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.academic_is_student_in_turma(UUID) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.academic_profile_in_teacher_classes(UUID) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.academic_profile_is_my_teacher(UUID) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.academic_is_teacher_of_material(UUID) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.academic_is_student_of_material(UUID) FROM PUBLIC, anon;

GRANT EXECUTE ON FUNCTION public.academic_is_teacher_of_turma(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.academic_is_student_in_turma(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.academic_profile_in_teacher_classes(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.academic_profile_is_my_teacher(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.academic_is_teacher_of_material(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.academic_is_student_of_material(UUID) TO authenticated;

-- Profiles: admins see all, professors see students in their classes,
-- students see themselves and the teachers assigned to their classes.
DROP POLICY IF EXISTS "profiles readable by authenticated" ON public.profiles;
DROP POLICY IF EXISTS "users update own profile" ON public.profiles;
DROP POLICY IF EXISTS "admin insert profiles" ON public.profiles;
DROP POLICY IF EXISTS "admin delete profiles" ON public.profiles;

CREATE POLICY "academy profiles scoped read"
ON public.profiles FOR SELECT TO authenticated
USING (
  id = auth.uid()
  OR public.is_admin(auth.uid())
  OR public.academic_profile_in_teacher_classes(id)
  OR public.academic_profile_is_my_teacher(id)
);

CREATE POLICY "academy profiles admin update"
ON public.profiles FOR UPDATE TO authenticated
USING (public.is_admin(auth.uid()))
WITH CHECK (public.is_admin(auth.uid()));

CREATE POLICY "academy profiles self or admin insert"
ON public.profiles FOR INSERT TO authenticated
WITH CHECK (
  public.is_admin(auth.uid())
  OR (
    id = auth.uid()
    AND turma_id IS NULL
    AND COALESCE(cardinality(turma_ids), 0) = 0
    AND cpf IS NULL
    AND phone IS NULL
    AND address IS NULL
    AND enrollment_date IS NULL
    AND course_start_date IS NULL
    AND course_end_date IS NULL
  )
);

CREATE POLICY "academy profiles admin delete"
ON public.profiles FOR DELETE TO authenticated
USING (public.is_admin(auth.uid()));

-- Roles: a user sees their own role; a professor also sees the roles of
-- students in their classes; only admins can manage roles.
DROP POLICY IF EXISTS "roles readable by authenticated" ON public.user_roles;
DROP POLICY IF EXISTS "admin manage roles" ON public.user_roles;

CREATE POLICY "academy roles scoped read"
ON public.user_roles FOR SELECT TO authenticated
USING (
  user_id = auth.uid()
  OR public.is_admin(auth.uid())
  OR public.academic_profile_in_teacher_classes(user_id)
);

CREATE POLICY "academy roles admin manage"
ON public.user_roles FOR ALL TO authenticated
USING (public.is_admin(auth.uid()))
WITH CHECK (public.is_admin(auth.uid()));

-- Classes: admins manage all; professors see their own classes;
-- students see only classes assigned to their profile.
DROP POLICY IF EXISTS "turmas readable" ON public.turmas;
DROP POLICY IF EXISTS "turmas admin manage" ON public.turmas;

CREATE POLICY "academy turmas scoped read"
ON public.turmas FOR SELECT TO authenticated
USING (
  public.is_admin(auth.uid())
  OR professor_id = auth.uid()
  OR public.academic_is_student_in_turma(id)
);

CREATE POLICY "academy turmas admin manage"
ON public.turmas FOR ALL TO authenticated
USING (public.is_admin(auth.uid()))
WITH CHECK (public.is_admin(auth.uid()));

-- Materials: students read their class materials; professors manage only
-- materials they own or that belong to classes assigned to them.
DROP POLICY IF EXISTS "materials readable" ON public.materials;
DROP POLICY IF EXISTS "materials staff manage" ON public.materials;

CREATE POLICY "academy materials scoped read"
ON public.materials FOR SELECT TO authenticated
USING (
  public.is_admin(auth.uid())
  OR (
    public.has_role(auth.uid(), 'professor'::public.app_role)
    AND (
      professor_id = auth.uid()
      OR public.academic_is_teacher_of_turma(turma_id)
    )
  )
  OR public.academic_is_student_in_turma(turma_id)
);

CREATE POLICY "academy materials staff manage"
ON public.materials FOR ALL TO authenticated
USING (
  public.is_admin(auth.uid())
  OR (
    public.has_role(auth.uid(), 'professor'::public.app_role)
    AND professor_id = auth.uid()
    AND (turma_id IS NULL OR public.academic_is_teacher_of_turma(turma_id))
  )
)
WITH CHECK (
  public.is_admin(auth.uid())
  OR (
    public.has_role(auth.uid(), 'professor'::public.app_role)
    AND professor_id = auth.uid()
    AND (turma_id IS NULL OR public.academic_is_teacher_of_turma(turma_id))
  )
);

-- Announcements: global notices are visible to academic users; class notices
-- are scoped to the class. Professors can manage their own or assigned-class notices.
DROP POLICY IF EXISTS "announcements readable" ON public.announcements;
DROP POLICY IF EXISTS "announcements staff manage" ON public.announcements;

CREATE POLICY "academy announcements scoped read"
ON public.announcements FOR SELECT TO authenticated
USING (
  public.is_admin(auth.uid())
  OR author_id = auth.uid()
  OR (
    turma_id IS NULL
    AND (
      public.has_role(auth.uid(), 'professor'::public.app_role)
      OR public.has_role(auth.uid(), 'aluno'::public.app_role)
    )
  )
  OR public.academic_is_teacher_of_turma(turma_id)
  OR public.academic_is_student_in_turma(turma_id)
);

CREATE POLICY "academy announcements staff manage"
ON public.announcements FOR ALL TO authenticated
USING (
  public.is_admin(auth.uid())
  OR (
    public.has_role(auth.uid(), 'professor'::public.app_role)
    AND author_id = auth.uid()
    AND (turma_id IS NULL OR public.academic_is_teacher_of_turma(turma_id))
  )
)
WITH CHECK (
  public.is_admin(auth.uid())
  OR (
    public.has_role(auth.uid(), 'professor'::public.app_role)
    AND author_id = auth.uid()
    AND (turma_id IS NULL OR public.academic_is_teacher_of_turma(turma_id))
  )
);

-- Attendance: professors see/manage their assigned classes; students only see
-- records where their own student id appears in the attendance payload.
DROP POLICY IF EXISTS "attendance readable" ON public.attendance_records;
DROP POLICY IF EXISTS "attendance staff manage" ON public.attendance_records;

CREATE POLICY "academy attendance scoped read"
ON public.attendance_records FOR SELECT TO authenticated
USING (
  public.is_admin(auth.uid())
  OR public.academic_is_teacher_of_turma(turma_id)
  OR (
    public.has_role(auth.uid(), 'aluno'::public.app_role)
    AND EXISTS (
      SELECT 1
      FROM jsonb_array_elements(COALESCE(records, '[]'::JSONB)) item
      WHERE item ->> 'studentId' = auth.uid()::TEXT
    )
  )
);

CREATE POLICY "academy attendance staff manage"
ON public.attendance_records FOR ALL TO authenticated
USING (
  public.is_admin(auth.uid())
  OR (
    public.academic_is_teacher_of_turma(turma_id)
    AND professor_id = auth.uid()
  )
)
WITH CHECK (
  public.is_admin(auth.uid())
  OR (
    public.academic_is_teacher_of_turma(turma_id)
    AND professor_id = auth.uid()
  )
);

-- Progress: a student manages their own progress; professors only read/manage
-- progress tied to materials in their assigned classes.
DROP POLICY IF EXISTS "progress readable" ON public.material_progress;
DROP POLICY IF EXISTS "progress own or staff" ON public.material_progress;

CREATE POLICY "academy progress scoped read"
ON public.material_progress FOR SELECT TO authenticated
USING (
  public.is_admin(auth.uid())
  OR (
    student_id = auth.uid()
    AND public.academic_is_student_of_material(material_id)
  )
  OR public.academic_is_teacher_of_material(material_id)
);

CREATE POLICY "academy progress own or class staff manage"
ON public.material_progress FOR ALL TO authenticated
USING (
  public.is_admin(auth.uid())
  OR (
    student_id = auth.uid()
    AND public.academic_is_student_of_material(material_id)
  )
  OR public.academic_is_teacher_of_material(material_id)
)
WITH CHECK (
  public.is_admin(auth.uid())
  OR (
    student_id = auth.uid()
    AND public.academic_is_student_of_material(material_id)
  )
  OR public.academic_is_teacher_of_material(material_id)
);

-- Submissions: students upload to their own account; professors review only
-- submissions from classes assigned to them.
DROP POLICY IF EXISTS "submissions readable" ON public.submissions;
DROP POLICY IF EXISTS "submissions own or staff" ON public.submissions;

CREATE POLICY "academy submissions scoped read"
ON public.submissions FOR SELECT TO authenticated
USING (
  public.is_admin(auth.uid())
  OR student_id = auth.uid()
  OR public.academic_is_teacher_of_turma(turma_id)
);

CREATE POLICY "academy submissions own insert"
ON public.submissions FOR INSERT TO authenticated
WITH CHECK (
  student_id = auth.uid()
  AND public.has_role(auth.uid(), 'aluno'::public.app_role)
  AND (turma_id IS NULL OR public.academic_is_student_in_turma(turma_id))
);

CREATE POLICY "academy submissions staff update"
ON public.submissions FOR UPDATE TO authenticated
USING (
  public.is_admin(auth.uid())
  OR public.academic_is_teacher_of_turma(turma_id)
)
WITH CHECK (
  public.is_admin(auth.uid())
  OR public.academic_is_teacher_of_turma(turma_id)
);

CREATE POLICY "academy submissions staff delete"
ON public.submissions FOR DELETE TO authenticated
USING (
  public.is_admin(auth.uid())
  OR public.academic_is_teacher_of_turma(turma_id)
);

-- Payments: students see only their own charges; admins manage all payments.
DROP POLICY IF EXISTS "payments readable" ON public.payments;
DROP POLICY IF EXISTS "payments admin manage" ON public.payments;

CREATE POLICY "academy payments own or admin read"
ON public.payments FOR SELECT TO authenticated
USING (student_id = auth.uid() OR public.is_admin(auth.uid()));

CREATE POLICY "academy payments admin manage"
ON public.payments FOR ALL TO authenticated
USING (public.is_admin(auth.uid()))
WITH CHECK (public.is_admin(auth.uid()));
