import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLMS } from '@/contexts/LMSContext';
import { Code, Eye, EyeOff, LogIn, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { supabase } from '@/integrations/supabase/client';

const demoAccessEnabled = import.meta.env.DEV && import.meta.env.VITE_ENABLE_ACADEMY_DEMO_ACCESS === 'true';

const demoCredentials = [
  { role: 'Admin Slime Code', email: 'admslimecode@gmail.com', password: 'slimecode@789' },
  { role: 'Admin', email: 'admin@codeschool.com', password: 'admin123' },
  { role: 'Professor', email: 'maria@codeschool.com', password: 'prof123' },
  { role: 'Aluno', email: 'ana@codeschool.com', password: 'aluno123' },
  { role: 'Vendedor', email: 'vendas@code.com', password: 'vendas123' },
];

export default function Login() {
  const { loginByCredentials } = useLMS();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showAdminSetup, setShowAdminSetup] = useState(false);
  const [setupName, setSetupName] = useState('');
  const [setupEmail, setSetupEmail] = useState('');
  const [setupPassword, setSetupPassword] = useState('');
  const [setupSecret, setSetupSecret] = useState('');
  const [setupError, setSetupError] = useState('');
  const [isSetupLoading, setIsSetupLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const normalizedEmail = email.trim();
    if (!normalizedEmail) {
      setError('Digite seu e-mail');
      return;
    }

    if (!password) {
      setError('Digite sua senha');
      return;
    }

    setIsLoading(true);
    try {
      const result = await loginByCredentials(normalizedEmail, password) as {
        success: boolean;
        error?: string;
        role?: string;
      };

      if (!result.success) {
        setError(result.error || 'Não foi possível fazer login.');
        return;
      }

      const routes: Record<string, string> = {
        admin: '/admin',
        professor: '/professor',
        aluno: '/aluno',
        vendedor: '/vendedor',
      };
      const destination = routes[result.role || ''];
      if (!destination) {
        setError('Sua conta não possui um perfil de acesso reconhecido.');
        return;
      }

      navigate(destination, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Não foi possível conectar ao sistema. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = async (credential: typeof demoCredentials[number]) => {
    setEmail(credential.email);
    setPassword(credential.password);
    setError('');
    setIsLoading(true);

    try {
      const result = await loginByCredentials(credential.email, credential.password) as {
        success: boolean;
        error?: string;
        role?: string;
      };

      if (!result.success) {
        setError(result.error || 'Não foi possível entrar com esta conta de demonstração.');
        return;
      }

      // O contexto local de testes pode não retornar role; nesse caso,
      // usamos o perfil definido para o botão clicado.
      const demoRoleByLabel: Record<string, string> = {
        'Admin Slime Code': 'admin',
        Admin: 'admin',
        Professor: 'professor',
        Aluno: 'aluno',
        Vendedor: 'vendedor',
      };
      const role = result.role || demoRoleByLabel[credential.role];
      const routes: Record<string, string> = {
        admin: '/admin',
        professor: '/professor',
        aluno: '/aluno',
        vendedor: '/vendedor',
      };
      const destination = routes[role];

      if (!destination) {
        setError('Esta conta de demonstração não possui um perfil de acesso reconhecido.');
        return;
      }

      navigate(destination, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Não foi possível entrar com esta conta de demonstração.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFirstAdminSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setSetupError('');

    if (setupName.trim().length < 2) {
      setSetupError('Informe o nome do administrador.');
      return;
    }
    if (setupPassword.length < 12) {
      setSetupError('A senha do administrador deve ter pelo menos 12 caracteres.');
      return;
    }
    if (setupSecret.length < 32) {
      setSetupError('A chave de configuração precisa ter pelo menos 32 caracteres.');
      return;
    }

    setIsSetupLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('bootstrap-admin', {
        body: {
          name: setupName.trim(),
          email: setupEmail.trim(),
          password: setupPassword,
          bootstrapSecret: setupSecret,
        },
      });

      if (error) {
        const detail = await (error as any).context?.json?.().catch(() => null);
        throw new Error(detail?.error || 'Não foi possível criar o primeiro administrador. Verifique a configuração do servidor.');
      }
      if (data?.error) throw new Error(data.error);

      const loginResult = await loginByCredentials(setupEmail.trim(), setupPassword) as {
        success: boolean;
        error?: string;
        role?: string;
      };
      if (!loginResult.success || loginResult.role !== 'admin') {
        setSetupError('Administrador criado. Volte ao login e entre com o e-mail e a senha cadastrados.');
        setShowAdminSetup(false);
        setEmail(setupEmail.trim());
        setPassword('');
        return;
      }

      navigate('/admin', { replace: true });
    } catch (err) {
      setSetupError(err instanceof Error ? err.message : 'Não foi possível concluir a configuração.');
    } finally {
      setIsSetupLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 md:p-6">
      <div className="w-full max-w-md animate-fade-in">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center h-14 w-14 md:h-16 md:w-16 rounded-2xl gradient-primary shadow-elevated mb-4 md:mb-6">
            <Code className="h-7 w-7 md:h-8 md:w-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            CodeSchool
          </h1>
          <p className="text-base text-muted-foreground">
            Sistema de Gestão de Aprendizagem
          </p>
        </div>

        {/* Login Form */}
        <div className="rounded-2xl border border-border bg-card p-6 md:p-8 shadow-soft">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">E-mail</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                autoComplete="email"
                required
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Senha</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  required
                  className="h-11 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-11 gradient-primary shadow-soft"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Entrando...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <LogIn className="h-4 w-4" />
                  Entrar
                </span>
              )}
            </Button>
          </form>
        </div>

        {demoAccessEnabled && (
          <div className="mt-5 rounded-xl border border-dashed border-border bg-muted/20 p-4">
            <div className="mb-3">
              <p className="text-sm font-semibold text-foreground">Acesso rápido para testes</p>
              <p className="text-xs text-muted-foreground">Preenche os campos com uma das contas de demonstração já existentes.</p>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {demoCredentials.map((credential) => (
                <Button
                  key={credential.email}
                  type="button"
                  variant="outline"
                  className="justify-between bg-background"
                  onClick={() => handleDemoLogin(credential)}
                  disabled={isLoading}
                >
                  <span>{credential.role}</span>
                  <span className="text-xs text-muted-foreground">{credential.email}</span>
                </Button>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Disponível somente no ambiente de desenvolvimento. Não aparece na versão publicada.
            </p>
          </div>
        )}

        <div className="mt-6 rounded-xl border border-border bg-muted/30 p-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <p className="text-sm font-medium text-foreground">Primeiro acesso administrativo</p>
              <p className="text-sm text-muted-foreground">Use esta opção somente depois de configurar a chave secreta no servidor.</p>
            </div>
            <Button type="button" size="sm" variant="outline" onClick={() => { setShowAdminSetup(value => !value); setSetupError(''); }}>
              {showAdminSetup ? 'Fechar' : 'Configurar admin'}
            </Button>
          </div>
          {showAdminSetup && (
            <form onSubmit={handleFirstAdminSetup} className="mt-4 space-y-3">
              {setupError && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{setupError}</AlertDescription>
                </Alert>
              )}
              <div className="space-y-1">
                <Label htmlFor="setup-name">Nome do administrador</Label>
                <Input id="setup-name" value={setupName} onChange={e => setSetupName(e.target.value)} autoComplete="name" required />
              </div>
              <div className="space-y-1">
                <Label htmlFor="setup-email">E-mail administrativo</Label>
                <Input id="setup-email" type="email" value={setupEmail} onChange={e => setSetupEmail(e.target.value)} autoComplete="email" required />
              </div>
              <div className="space-y-1">
                <Label htmlFor="setup-password">Senha (mínimo 12 caracteres)</Label>
                <Input id="setup-password" type="password" value={setupPassword} onChange={e => setSetupPassword(e.target.value)} autoComplete="new-password" minLength={12} required />
              </div>
              <div className="space-y-1">
                <Label htmlFor="setup-secret">Chave secreta de configuração</Label>
                <Input id="setup-secret" type="password" value={setupSecret} onChange={e => setSetupSecret(e.target.value)} autoComplete="off" minLength={32} required />
              </div>
              <Button type="submit" className="w-full" disabled={isSetupLoading}>
                {isSetupLoading ? 'Configurando...' : 'Criar primeiro administrador'}
              </Button>
            </form>
          )}
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6">
          Acesso exclusivo para usuários cadastrados no Academy.
        </p>
      </div>
    </div>
  );
}
