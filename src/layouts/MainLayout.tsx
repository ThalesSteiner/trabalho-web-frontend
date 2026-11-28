import { NavLink, Outlet } from 'react-router';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';
import { itensMenu } from './menu';

export function MainLayout() {
  const { usuario, logout } = useAuth();

  return (
    <div className="flex min-h-svh">
      <aside className="flex w-56 flex-col gap-1 border-r p-4">
        <span className="mb-4 font-semibold">Trabalho Web</span>
        {itensMenu.map((item) => (
          <NavLink
            key={item.rota}
            to={item.rota}
            end
            className={({ isActive }) =>
              cn('rounded-md px-3 py-2 text-sm hover:bg-muted', isActive && 'bg-muted font-medium')
            }
          >
            {item.rotulo}
          </NavLink>
        ))}
        <div className="mt-auto flex flex-col gap-2 text-sm">
          <span className="truncate text-muted-foreground">{usuario?.nome}</span>
          <Button variant="outline" onClick={logout}>
            Sair
          </Button>
        </div>
      </aside>
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}
