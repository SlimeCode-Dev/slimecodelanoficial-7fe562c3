# Configuração do primeiro administrador do Academy

O acesso administrativo do Academy usa o Supabase Auth e a tabela `user_roles`. As contas antigas exibidas como demonstração no login não são contas reais do Academy.

## 1. Confirme o projeto Supabase

O `project_id` em `supabase/config.toml` foi alinhado ao projeto indicado por `VITE_SUPABASE_URL` e `VITE_SUPABASE_PROJECT_ID` em `.env`. Antes de executar comandos, confirme que esse é o projeto usado pelo app publicado.

## 2. Configure uma chave de bootstrap

Crie uma chave aleatória forte com pelo menos 32 caracteres. Não use senha de administrador, chave publishable, anon, service-role ou credencial já existente.

Pelo Supabase CLI, na raiz do repositório, confirme o projeto ligado à pasta e aplique a migração de permissões acadêmicas:

```bash
supabase link --project-ref <PROJECT_ID_DO_APP>
supabase db push
supabase secrets set ACADEMY_BOOTSTRAP_SECRET="COLOQUE_AQUI_UMA_CHAVE_ALEATORIA_FORTE"
supabase functions deploy bootstrap-admin
```

A função precisa de `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY`, normalmente disponíveis no ambiente das Edge Functions do Supabase. Nunca coloque a service-role key no frontend ou no GitHub.

## 3. Crie o administrador

Abra a tela de login do site, selecione **Configurar admin** e informe nome, e-mail, uma senha forte com pelo menos 12 caracteres e a chave de bootstrap configurada no passo anterior.

O endpoint só cria uma conta enquanto não existir nenhum papel `admin` em `user_roles`. Ele cria o usuário no Supabase Auth, garante o perfil e atribui o papel administrativo. Depois de criado, o próprio endpoint recusa novas tentativas.

## 4. Desative o bootstrap

Depois de conseguir entrar no painel, remova a chave do projeto:

```bash
supabase secrets unset ACADEMY_BOOTSTRAP_SECRET
```

Também remova o endpoint de bootstrap em uma alteração posterior ou mantenha-o desativado. A função verifica a existência de um administrador, mas uma superfície de bootstrap não deve permanecer habilitada sem necessidade.

## Importante sobre dados

As alterações desta branch atuam nas telas e funções do Academy e nas tabelas acadêmicas de perfis, papéis, turmas, materiais, comunicados, presença, progresso, entregas e pagamentos. A migração restringe a leitura de dados ao papel e às turmas do usuário. Não cria, remove nem altera tabelas, funções, migrações, políticas ou dados da Game House/LAN House.
