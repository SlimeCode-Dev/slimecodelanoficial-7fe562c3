CREATE TABLE public.lan_matriculas (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text,
  phone text,
  curso text NOT NULL DEFAULT 'design',
  status text NOT NULL DEFAULT 'interessado',
  dia_aula text,
  horario text,
  note text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.lan_matriculas TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.lan_matriculas TO authenticated;
GRANT ALL ON public.lan_matriculas TO service_role;

ALTER TABLE public.lan_matriculas ENABLE ROW LEVEL SECURITY;

CREATE POLICY "lan_matriculas read" ON public.lan_matriculas FOR SELECT USING (true);
CREATE POLICY "lan_matriculas write" ON public.lan_matriculas FOR INSERT WITH CHECK (true);
CREATE POLICY "lan_matriculas update" ON public.lan_matriculas FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "lan_matriculas delete" ON public.lan_matriculas FOR DELETE USING (true);

CREATE TRIGGER lan_matriculas_updated_at BEFORE UPDATE ON public.lan_matriculas
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();