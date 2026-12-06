import { Navigate, Outlet } from 'react-router';
import type { Perfil } from '@/data/auth/auth.types';
import { useAuth } from '@/hooks/useAuth';

interface ProtectedRouteProps {
  perfis?: Perfil[];
}

export function ProtectedRoute({ perfis }: ProtectedRouteProps) {
  const { autenticado, carregando, usuario } = useAuth();
  if (!autenticado) return <Navigate to="/login" replace />;
  if (carregando) return <p className="p-6 text-muted-foreground">Carregando...</p>;
  if (perfis && !perfis.some((perfil) => perfil === usuario?.perfil)) {
    return <p role="alert" className="p-6">Seu perfil não tem acesso a esta página.</p>;
  }
  return <Outlet />;
}
