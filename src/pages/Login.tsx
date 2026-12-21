import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLMS } from '@/contexts/LMSContext';
import { Code, Eye, EyeOff, LogIn, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function Login() {
  const { loginByCredentials } = useLMS();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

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

        <div className="mt-6 rounded-xl border border-border bg-muted/30 p-4">
          <p className="text-sm font-medium text-foreground mb-1">
            Acesso ao Academy
          </p>
          <p className="text-sm text-muted-foreground">
            Entre com o e-mail e a senha da sua conta escolar. Contas de demonstração antigas não dão acesso ao sistema. Caso ainda não tenha cadastro, solicite ao administrador da Slime Code.
          </p>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6">
          Acesso exclusivo para usuários cadastrados no Academy.
        </p>
      </div>
    </div>
  );
}
