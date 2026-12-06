import { Outlet } from 'react-router';
import { Footer } from '@/components/comum/Footer';
import { Sidebar } from '@/components/comum/Sidebar';
import { useAuth } from '@/hooks/useAuth';
import { itensMenu } from './menu';

export function MainLayout() {
  const { usuario, logout } = useAuth();

  return (
    <div className="flex min-h-svh">
      <Sidebar itens={itensMenu} perfil={usuario?.perfil} nomeUsuario={usuario?.nome} onSair={logout} />
      <div className="flex flex-1 flex-col">
        <main className="flex-1 p-6">
          <Outlet />
        </main>
        <Footer
          materia="Programação Web"
          professor="Diego"
          integrantes={['Thales', 'Isabela', 'Pedro', 'Daniel', 'Iuri']}
          linkFrontend="https://github.com/ThalesSteiner/trabalho-web-frontend"
          linkBackend="https://github.com/ThalesSteiner/Trabalho-Web"
        />
      </div>
    </div>
  );
}
