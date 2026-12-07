import { BrowserRouter, Route, Routes } from 'react-router';
import { MainLayout } from '@/layouts/MainLayout';
import { DashboardPage } from '@/pages/DashboardPage';
import { RelatoriosEstoquePage } from '@/pages/RelatoriosEstoquePage';
import { HomePage } from '@/pages/HomePage';
import { LoginPage } from '@/pages/LoginPage';
import { CadastroPage } from '@/pages/CadastroPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { LojasPage } from '@/pages/LojasPage';
import { ProtectedRoute } from './ProtectedRoute';
import { EstoquePage } from '@/pages/EstoquePage';
import { ItensPage } from '@/pages/ItensPage';
import { UsuariosPage } from '@/pages/UsuariosPage';
import { CatalogoPage } from '@/pages/CatalogoPage';
import { PagamentosPage } from '@/pages/PagamentosPage';
import { NotasFiscaisPage } from '@/pages/NotasFiscaisPage';
import { VendasPage } from '@/pages/VendasPage';
import { PrecosPage } from '@/pages/PrecosPage';
import { HistoricoPrecosPage } from '@/pages/HistoricoPrecosPage';
import { PromocoesPage } from '@/pages/PromocoesPage';
import { CustosPage } from '@/pages/CustosPage';
import { CategoriasCustoPage } from '@/pages/CategoriasCustoPage';
import { FornecedoresPage } from '@/pages/FornecedoresPage';
import { PedidosCompraPage } from '@/pages/PedidosCompraPage';

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/cadastro" element={<CadastroPage />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="estoque" element={<EstoquePage />} />
            <Route path="estoque/relatorios" element={<RelatoriosEstoquePage />} />
            <Route path="lojas" element={<LojasPage />} />
            <Route path="catalogo" element={<CatalogoPage />} />
            <Route path="pagamentos" element={<PagamentosPage />} />
            <Route element={<ProtectedRoute perfis={['ADMIN', 'FUNCIONARIO']} />}>
              <Route path="fornecedores" element={<FornecedoresPage />} />
              <Route path="pedidos-compra" element={<PedidosCompraPage />} />
              <Route path="notas-fiscais" element={<NotasFiscaisPage />} />
              <Route path="vendas" element={<VendasPage />} />
              <Route path="precos" element={<PrecosPage />} />
              <Route path="precos/item/:itemId/historico" element={<HistoricoPrecosPage />} />
            </Route>
            <Route element={<ProtectedRoute perfis={['ADMIN']} />}>
              <Route path="itens" element={<ItensPage />} />
              <Route path="usuarios" element={<UsuariosPage />} />
              <Route path="promocoes" element={<PromocoesPage />} />
              <Route path="custos" element={<CustosPage />} />
              <Route path="categorias-custo" element={<CategoriasCustoPage />} />
            </Route>
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
