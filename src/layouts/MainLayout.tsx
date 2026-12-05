import { Outlet } from 'react-router';
import { Sidebar } from '@/components/comum/Sidebar';
import { useAuth } from '@/hooks/useAuth';
import { itensMenu } from './menu';

export function MainLayout() {
  const { usuario, logout } = useAuth();

  return (
    <div className="flex min-h-svh">
      <Sidebar itens={itensMenu} perfil={usuario?.perfil} nomeUsuario={usuario?.nome} onSair={logout} />
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}
