# Configuração do primeiro administrador do Academy

O acesso administrativo do Academy usa o Supabase Auth e a tabela `user_roles`. As contas antigas exibidas como demonstração no login não são contas reais do Academy.

## 1. Confirme o projeto Supabase

O `project_id` em `supabase/config.toml` foi alinhado ao projeto indicado por `VITE_SUPABASE_URL` e `VITE_SUPABASE_PROJECT_ID` em `.env`. Antes de executar comandos, confirme que esse é o projeto usado pelo app publicado.

## 2. Configure uma chave de bootstrap

Crie uma chave aleatória forte com pelo menos 32 caracteres. Não use senha de administrador, chave publishable, anon, service-role ou credencial já existente.

Pelo Supabase CLI, na raiz do repositório:

```bash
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

As correções desta branch são limitadas ao login e inicialização do Academy, ao procedimento do primeiro administrador e à configuração de destino do Supabase CLI. Não alteram as tabelas, funções, migrações ou dados da Game House/LAN House.
