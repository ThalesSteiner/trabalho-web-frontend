import { api } from '@/lib/api/api';
import type { ListaPaginada, Paginacao } from '@/data/comum/paginacao.types';
import type { FiltrosLoja, Loja, SalvarLoja } from '@/data/loja/loja.types';
export const lojaService = {
  listar: async (filtros: FiltrosLoja & Paginacao) =>
(await api.get<ListaPaginada<Loja>>('/lojas', { params: filtros })).data,
  buscarPorId: async (id: number) => (await api.get<Loja>(`/lojas/${id}`)).data,
  criar: async (dados: SalvarLoja) => (await api.post<Loja>('/lojas', dados)).data,
  atualizar: async (id: number, dados: Partial<SalvarLoja>) => (await api.patch<Loja>(`/lojas/${id}`, dados)).data,
  excluir: async (id: number) => {
await api.delete(`/lojas/${id}`);
  },
};