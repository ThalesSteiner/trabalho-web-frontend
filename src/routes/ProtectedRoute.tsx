import { Navigate, Outlet } from 'react-router';
import { useAuth } from '@/hooks/useAuth';

export function ProtectedRoute() {
  const { autenticado, carregando } = useAuth();
  if (!autenticado) return <Navigate to="/login" replace />;
  if (carregando) return <p className="p-6 text-muted-foreground">Carregando...</p>;
  return <Outlet />;
}
