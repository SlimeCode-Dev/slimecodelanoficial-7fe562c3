-- Valor da mensalidade configurado por aluno (editável no financeiro).
-- Alunos existentes ficam com NULL e a interface usa o valor das
-- mensalidades pendentes (ou o padrão inicial) até o admin configurar.
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS monthly_fee NUMERIC(10,2)
  CHECK (monthly_fee IS NULL OR monthly_fee > 0);
