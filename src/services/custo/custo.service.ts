import { api } from '@/lib/api/api';
import type { ListaPaginada, Paginacao } from '@/data/comum/paginacao.types';
import type { Custo, FiltrosCusto, ResumoCusto, ResumoPorCategoria, SalvarCusto } from '@/data/custo/custo.types';

const rota = '/custos';

export const custoService = {
  listar: async (params: FiltrosCusto & Paginacao) => (await api.get<ListaPaginada<Custo>>(rota, { params })).data,
  buscarPorId: async (id: number) => (await api.get<Custo>(rota + '/' + id)).data,
  criar: async (dados: SalvarCusto) => (await api.post<Custo>(rota, dados)).data,
  atualizar: async (id: number, dados: Partial<SalvarCusto>) => (await api.patch<Custo>(rota + '/' + id, dados)).data,
  excluir: async (id: number) => { await api.delete(rota + '/' + id); },
  resumo: async (params: FiltrosCusto) => (await api.get<ResumoCusto>(rota + '/resumo', { params })).data,
  resumoPorCategoria: async (params: FiltrosCusto & Paginacao) =>
    (await api.get<ListaPaginada<ResumoPorCategoria>>(rota + '/resumo-por-categoria', { params })).data,
};
