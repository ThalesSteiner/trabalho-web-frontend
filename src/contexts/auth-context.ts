import { createContext } from 'react';
import type { LoginRequest, Usuario } from '@/data/auth/auth.types';

export interface AuthContextValue {
  usuario: Usuario | null;
  autenticado: boolean;
  carregando: boolean;
  login: (dados: LoginRequest) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
