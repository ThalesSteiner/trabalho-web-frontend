import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/hooks/useAuth';
import { mensagemDeErro } from '@/lib/api/erro';
import { authService } from '@/services/auth/auth.service';

export function CadastroPage() {
  const { autenticado, login } = useAuth();
  const navigate = useNavigate();
  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  if (autenticado) return <Navigate to="/" replace />;

  async function enviar(e: FormEvent) {
    e.preventDefault();
    const cpfNumeros = cpf.replace(/\D/g, '');
    if (!nome.trim()) return setErro('Informe o nome.');
    if (cpfNumeros && cpfNumeros.length !== 11) return setErro('O CPF deve ter 11 números.');
    if (!email.includes('@')) return setErro('Informe um e-mail válido.');
    if (senha.length < 8) return setErro('A senha deve ter pelo menos 8 caracteres.');
    setErro(null);
    setEnviando(true);
    try {
      await authService.registrar({ nome: nome.trim(), cpf: cpfNumeros || undefined, email, senha });
      await login({ email, senha });
      navigate('/', { replace: true });
    } catch (falha) {
      setErro(mensagemDeErro(falha));
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="flex min-h-svh items-center justify-center p-4">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Criar conta</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={enviar} noValidate className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="nome">Nome</Label>
              <Input id="nome" maxLength={120} value={nome} onChange={(e) => setNome(e.target.value)} />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="cpf">CPF (opcional)</Label>
              <Input id="cpf" inputMode="numeric" maxLength={14} value={cpf} onChange={(e) => setCpf(e.target.value)} />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="email">E-mail</Label>
              <Input id="email" type="email" maxLength={160} value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="senha">Senha</Label>
              <Input id="senha" type="password" value={senha} onChange={(e) => setSenha(e.target.value)} />
            </div>
            {erro && <p className="text-sm text-destructive">{erro}</p>}
            <Button type="submit" disabled={enviando}>
              {enviando ? 'Criando...' : 'Criar conta'}
            </Button>
            <p className="text-center text-sm">
              Já tem conta? <Link to="/login" className="underline">Entrar</Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
