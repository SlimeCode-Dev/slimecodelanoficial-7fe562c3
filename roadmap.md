# Cópia adicional para o Supabase
- [x] Conectar com segurança ao projeto de destino informado pelo responsável; ele confirmou usar o Supabase já conectado em 24/12/2026.
- [x] Verificar acesso: descrição da Data API responde 200; `lan_clientes` não está disponível (PGRST205).
- [ ] Preparar estrutura e cópia inicial no destino; aguarda exportação completa pelo responsável em Mais → Banco de dados → Gerenciar → Configurações → Exportar dados e restauração no Supabase externo. Não substituir nem remover a Lovable Cloud.
- [ ] Implementar e validar envio dos dados atualizados a cada cinco minutos com recuperação de falhas; aguarda estrutura acessível no destino e validação da cópia inicial. Preservar telas e operações do vendedor. Nova verificação em 23/12/2026: `lan_clientes` continua indisponível no destino (HTTP 404, PGRST205); nenhum agendamento ativado.

# Pendências da área acadêmica
- [x] Aplicar exatamente as migrations `20261223200000_student_monthly_fee.sql` e `20261223210000_company_expenses.sql` na Lovable Cloud; coluna, tabela e política conferidas em 24/12/2026.
- [x] Atualizar o primeiro acesso para admslimecode@proton.me e explicar erros por campo.
- [ ] Concluir o primeiro acesso de admslimecode@proton.me: chave escolhida pelo responsável salva; aguarda nome e senha, sem confirmação por e-mail.
- [ ] Validar cadastro e login de professor/aluno, turmas e persistência das parcelas nas telas com uma conta administrativa autorizada; aguarda o primeiro acesso.

Verificado: acesso acadêmico de demonstração removido; sessão local antiga não abre cadastros escolares no navegador; cadastro, edição e exclusão exigem sessão real e enviam o token atual; primeiro acesso disponível com e-mail confirmado; dez testes aprovados. Nenhum fluxo ou registro da lan house foi alterado. A validação de criação real ainda depende do primeiro acesso acima.
