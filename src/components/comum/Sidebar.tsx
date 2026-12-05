import { NavLink } from 'react-router';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { ItemMenu } from '@/layouts/menu';

interface SidebarProps {
  itens: ItemMenu[];
  perfil?: string;
  nomeUsuario?: string;
  onSair: () => void;
}

export function Sidebar({ itens, perfil, nomeUsuario, onSair }: SidebarProps) {
  const permitidos = itens.filter((item) => item.perfis.some((p) => p === perfil));

  return (
    <aside className="flex w-56 flex-col gap-1 border-r p-4">
      <span className="mb-4 font-semibold">Trabalho Web</span>
      <nav className="flex flex-col gap-1">
        {permitidos.map((item) => (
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
      </nav>
      <div className="mt-auto flex flex-col gap-2 text-sm">
        <span className="truncate text-muted-foreground">{nomeUsuario}</span>
        <Button variant="outline" onClick={onSair}>
          Sair
        </Button>
      </div>
    </aside>
  );
}
