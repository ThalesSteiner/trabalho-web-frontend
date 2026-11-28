import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { tokenStorage } from '@/lib/api/token';
import { authService } from '@/services/auth/auth.service';
import type { LoginRequest, Usuario } from '@/data/auth/auth.types';
import { AuthContext } from './auth-context';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState(tokenStorage.obter);
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [carregando, setCarregando] = useState(() => !!tokenStorage.obter());

  useEffect(() => {
    if (!token) return;
    authService
      .me()
      .then(setUsuario)
      .catch(() => setUsuario(null))
      .finally(() => setCarregando(false));
  }, [token]);

  const login = useCallback(async (dados: LoginRequest) => {
    const { token } = await authService.login(dados);
    tokenStorage.salvar(token);
    setCarregando(true);
    setToken(token);
  }, []);

  const logout = useCallback(() => {
    tokenStorage.remover();
    setToken(null);
    setUsuario(null);
  }, []);

  const value = useMemo(
    () => ({ usuario, autenticado: !!token, carregando, login, logout }),
    [usuario, token, carregando, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
