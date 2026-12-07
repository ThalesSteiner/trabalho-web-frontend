import type { Perfil } from '@/data/auth/auth.types';

export interface ItemMenu {
  rota: string;
  rotulo: string;
  perfis: Perfil[];
}

export const itensMenu: ItemMenu[] = [
  { rota: '/', rotulo: 'Início', perfis: ['ADMIN', 'FUNCIONARIO', 'CLIENTE'] },
  { rota: '/catalogo', rotulo: 'Catálogo', perfis: ['ADMIN', 'FUNCIONARIO', 'CLIENTE'] },
  { rota: '/pagamentos', rotulo: 'Pagamentos', perfis: ['ADMIN', 'FUNCIONARIO', 'CLIENTE'] },
  { rota: '/notas-fiscais', rotulo: 'Notas fiscais', perfis: ['ADMIN', 'FUNCIONARIO'] },
  { rota: '/vendas', rotulo: 'Vendas', perfis: ['ADMIN', 'FUNCIONARIO'] },
  { rota: '/dashboard', rotulo: 'Dashboard', perfis: ['ADMIN'] },
  { rota: '/estoque/relatorios', rotulo: 'Relatórios de estoque', perfis: ['ADMIN', 'FUNCIONARIO'] },
  { rota: '/lojas', rotulo: 'Lojas', perfis: ['ADMIN', 'FUNCIONARIO'] },
  { rota: '/estoque', rotulo: 'Estoque', perfis: ['ADMIN', 'FUNCIONARIO'] },
  { rota: '/itens', rotulo: 'Itens', perfis: ['ADMIN'] },
  { rota: '/usuarios', rotulo: 'Usuários', perfis: ['ADMIN'] },
  { rota: '/precos', rotulo: 'Preços', perfis: ['ADMIN', 'FUNCIONARIO'] },
  { rota: '/promocoes', rotulo: 'Promoções', perfis: ['ADMIN'] },
  { rota: '/custos', rotulo: 'Custos', perfis: ['ADMIN'] },
  { rota: '/categorias-custo', rotulo: 'Categorias de custo', perfis: ['ADMIN'] },
  { rota: '/fornecedores', rotulo: 'Fornecedores', perfis: ['ADMIN', 'FUNCIONARIO'] },
  { rota: '/pedidos-compra', rotulo: 'Pedidos de compra', perfis: ['ADMIN', 'FUNCIONARIO'] }
];
