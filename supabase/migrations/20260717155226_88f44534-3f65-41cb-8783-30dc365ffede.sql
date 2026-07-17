
-- ============ LAN CLIENTES ============
CREATE TABLE IF NOT EXISTS public.lan_clientes (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT,
  cpf TEXT,
  phone TEXT,
  address TEXT,
  age INTEGER,
  saldo_minutos INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.lan_clientes TO anon, authenticated;
GRANT ALL ON public.lan_clientes TO service_role;
ALTER TABLE public.lan_clientes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "lan_clientes read" ON public.lan_clientes FOR SELECT USING (true);
CREATE POLICY "lan_clientes write" ON public.lan_clientes FOR INSERT WITH CHECK (true);
CREATE POLICY "lan_clientes update" ON public.lan_clientes FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "lan_clientes delete" ON public.lan_clientes FOR DELETE USING (true);

-- ============ LAN COMPUTERS ============
CREATE TABLE IF NOT EXISTS public.lan_computers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'livre',
  user_id TEXT,
  tempo_comprado_minutos INTEGER NOT NULL DEFAULT 0,
  tempo_usado_minutos INTEGER NOT NULL DEFAULT 0,
  timestamp_ultimo_inicio TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.lan_computers TO anon, authenticated;
GRANT ALL ON public.lan_computers TO service_role;
ALTER TABLE public.lan_computers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "lan_computers read" ON public.lan_computers FOR SELECT USING (true);
CREATE POLICY "lan_computers write" ON public.lan_computers FOR INSERT WITH CHECK (true);
CREATE POLICY "lan_computers update" ON public.lan_computers FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "lan_computers delete" ON public.lan_computers FOR DELETE USING (true);

-- ============ LAN TIME TRANSACTIONS ============
CREATE TABLE IF NOT EXISTS public.lan_time_transactions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  seller_id TEXT,
  minutes INTEGER NOT NULL DEFAULT 0,
  amount_paid NUMERIC(10,2) NOT NULL DEFAULT 0,
  note TEXT,
  computer_id TEXT,
  payment_method TEXT,
  operation TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.lan_time_transactions TO anon, authenticated;
GRANT ALL ON public.lan_time_transactions TO service_role;
ALTER TABLE public.lan_time_transactions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "lan_tx read" ON public.lan_time_transactions FOR SELECT USING (true);
CREATE POLICY "lan_tx write" ON public.lan_time_transactions FOR INSERT WITH CHECK (true);
CREATE POLICY "lan_tx update" ON public.lan_time_transactions FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "lan_tx delete" ON public.lan_time_transactions FOR DELETE USING (true);

-- ============ TRIGGERS updated_at ============
CREATE TRIGGER lan_clientes_updated_at
BEFORE UPDATE ON public.lan_clientes
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER lan_computers_updated_at
BEFORE UPDATE ON public.lan_computers
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- ============ RPCs ============

-- Heartbeat: persiste os segundos decorridos no tempo_usado_minutos (limitado ao comprado)
CREATE OR REPLACE FUNCTION public.lan_computer_heartbeat(_computer_id TEXT)
RETURNS public.lan_computers
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE r public.lan_computers;
DECLARE elapsed_min INTEGER := 0;
BEGIN
  SELECT * INTO r FROM public.lan_computers WHERE id = _computer_id;
  IF NOT FOUND THEN RETURN NULL; END IF;
  IF r.status = 'ativo' AND r.timestamp_ultimo_inicio IS NOT NULL THEN
    elapsed_min := GREATEST(0, FLOOR(EXTRACT(EPOCH FROM (now() - r.timestamp_ultimo_inicio)) / 60)::INT);
    IF elapsed_min > 0 THEN
      UPDATE public.lan_computers
      SET tempo_usado_minutos = LEAST(tempo_comprado_minutos, tempo_usado_minutos + elapsed_min),
          timestamp_ultimo_inicio = now(),
          updated_at = now()
      WHERE id = _computer_id RETURNING * INTO r;
    END IF;
  END IF;
  RETURN r;
END; $$;

-- Adiciona minutos ao tempo_comprado
CREATE OR REPLACE FUNCTION public.lan_computer_add_time(_computer_id TEXT, _minutes INTEGER)
RETURNS public.lan_computers
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE r public.lan_computers;
BEGIN
  UPDATE public.lan_computers
  SET tempo_comprado_minutos = tempo_comprado_minutos + GREATEST(0, _minutes),
      updated_at = now()
  WHERE id = _computer_id RETURNING * INTO r;
  RETURN r;
END; $$;

-- Retira minutos (sem passar do já usado)
CREATE OR REPLACE FUNCTION public.lan_computer_remove_time(_computer_id TEXT, _minutes INTEGER)
RETURNS public.lan_computers
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE r public.lan_computers;
BEGIN
  UPDATE public.lan_computers
  SET tempo_comprado_minutos = GREATEST(tempo_usado_minutos, tempo_comprado_minutos - GREATEST(0, _minutes)),
      updated_at = now()
  WHERE id = _computer_id RETURNING * INTO r;
  RETURN r;
END; $$;

-- Inicia sessão
CREATE OR REPLACE FUNCTION public.lan_computer_start(_computer_id TEXT)
RETURNS public.lan_computers
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE r public.lan_computers;
BEGIN
  UPDATE public.lan_computers
  SET status = 'ativo',
      timestamp_ultimo_inicio = now(),
      updated_at = now()
  WHERE id = _computer_id AND user_id IS NOT NULL
  RETURNING * INTO r;
  RETURN r;
END; $$;

-- Pausa (persiste elapsed)
CREATE OR REPLACE FUNCTION public.lan_computer_pause(_computer_id TEXT)
RETURNS public.lan_computers
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE r public.lan_computers;
DECLARE elapsed_min INTEGER := 0;
BEGIN
  SELECT * INTO r FROM public.lan_computers WHERE id = _computer_id;
  IF NOT FOUND THEN RETURN NULL; END IF;
  IF r.status = 'ativo' AND r.timestamp_ultimo_inicio IS NOT NULL THEN
    elapsed_min := GREATEST(0, FLOOR(EXTRACT(EPOCH FROM (now() - r.timestamp_ultimo_inicio)) / 60)::INT);
  END IF;
  UPDATE public.lan_computers
  SET status = 'pausado',
      tempo_usado_minutos = LEAST(tempo_comprado_minutos, tempo_usado_minutos + elapsed_min),
      timestamp_ultimo_inicio = NULL,
      updated_at = now()
  WHERE id = _computer_id RETURNING * INTO r;
  RETURN r;
END; $$;

-- Desconecta sem finalizar: salva saldo restante no cliente e libera o PC
CREATE OR REPLACE FUNCTION public.lan_computer_disconnect_save_saldo(_computer_id TEXT)
RETURNS public.lan_computers
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE r public.lan_computers;
DECLARE elapsed_min INTEGER := 0;
DECLARE saldo INTEGER := 0;
DECLARE uid TEXT;
BEGIN
  SELECT * INTO r FROM public.lan_computers WHERE id = _computer_id;
  IF NOT FOUND THEN RETURN NULL; END IF;
  uid := r.user_id;
  IF r.status = 'ativo' AND r.timestamp_ultimo_inicio IS NOT NULL THEN
    elapsed_min := GREATEST(0, FLOOR(EXTRACT(EPOCH FROM (now() - r.timestamp_ultimo_inicio)) / 60)::INT);
  END IF;
  saldo := GREATEST(0, r.tempo_comprado_minutos - LEAST(r.tempo_comprado_minutos, r.tempo_usado_minutos + elapsed_min));
  IF uid IS NOT NULL AND saldo > 0 THEN
    UPDATE public.lan_clientes
    SET saldo_minutos = COALESCE(saldo_minutos, 0) + saldo,
        updated_at = now()
    WHERE id = uid;
  END IF;
  UPDATE public.lan_computers
  SET status = 'livre',
      user_id = NULL,
      tempo_comprado_minutos = 0,
      tempo_usado_minutos = 0,
      timestamp_ultimo_inicio = NULL,
      updated_at = now()
  WHERE id = _computer_id RETURNING * INTO r;
  RETURN r;
END; $$;

-- Conecta cliente ao PC (opcionalmente com saldo prévio)
CREATE OR REPLACE FUNCTION public.lan_computer_assign(_computer_id TEXT, _user_id TEXT, _initial_minutes INTEGER DEFAULT 0)
RETURNS public.lan_computers
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE r public.lan_computers;
BEGIN
  UPDATE public.lan_computers
  SET user_id = _user_id,
      status = 'pausado',
      tempo_comprado_minutos = GREATEST(0, COALESCE(_initial_minutes, 0)),
      tempo_usado_minutos = 0,
      timestamp_ultimo_inicio = NULL,
      updated_at = now()
  WHERE id = _computer_id RETURNING * INTO r;
  RETURN r;
END; $$;
