CREATE TABLE public.lan_lista_espera (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text,
  minutos_desejados integer,
  note text,
  status text NOT NULL DEFAULT 'aguardando',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.lan_lista_espera TO anon, authenticated;
GRANT ALL ON public.lan_lista_espera TO service_role;
ALTER TABLE public.lan_lista_espera ENABLE ROW LEVEL SECURITY;
CREATE POLICY "lan_espera all" ON public.lan_lista_espera FOR ALL TO public USING (true) WITH CHECK (true);