import { api } from '@/lib/api/api';
import type {
  FiltrosDashboard,
  ItemMaisVendido,
  ListaPaginada,
  Paginacao,
  ResumoVendas,
  VendasPorDia,
  VendasPorLoja,
} from '@/data/dashboard/dashboard.types';
export const dashboardService = {
  resumo: async (filtros: FiltrosDashboard) =>
    (await api.get<ResumoVendas>('/dashboard/vendas', { params: filtros })).data,
  maisVendidos: async (filtros: FiltrosDashboard & Paginacao) =>
    (await api.get<ListaPaginada<ItemMaisVendido>>('/dashboard/mais-vendidos', { params: filtros })).data,
  vendasPorLoja: async (filtros: FiltrosDashboard & Paginacao) =>
    (await api.get<ListaPaginada<VendasPorLoja>>('/dashboard/vendas-por-loja', { params: filtros })).data,
  vendasPorDia: async (filtros: FiltrosDashboard & Paginacao) =>
    (await api.get<ListaPaginada<VendasPorDia>>('/dashboard/vendas-por-dia', { params: filtros })).data,
};