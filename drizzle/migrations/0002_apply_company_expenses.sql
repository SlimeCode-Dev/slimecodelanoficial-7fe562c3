-- Prejuízos/despesas da empresa (Academy + Game House) para o
-- Relatório Financeiro do admin. Apenas administradores acessam.
CREATE TABLE IF NOT EXISTS public.company_expenses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  description TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Outros',
  amount NUMERIC(10,2) NOT NULL CHECK (amount > 0),
  note TEXT,
  expense_date DATE NOT NULL DEFAULT CURRENT_DATE,
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.company_expenses ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin manage company expenses" ON public.company_expenses;
CREATE POLICY "admin manage company expenses" ON public.company_expenses
  FOR ALL TO authenticated
  USING (public.is_admin(auth.uid()))
  WITH CHECK (public.is_admin(auth.uid()));
