import { api } from '@/lib/api/api';
import type { ListaPaginada, Paginacao } from '@/data/comum/paginacao.types';
import type { CriarPreco, EditarPreco, FiltrosHistorico, FiltrosPreco, HistoricoPreco, Preco } from '@/data/preco/preco.types';

const rota = '/precos';

export const precoService = {
  listar: async (params: FiltrosPreco & Paginacao) => (await api.get<ListaPaginada<Preco>>(rota, { params })).data,
  buscarPorId: async (id: number) => (await api.get<Preco>(rota + '/' + id)).data,
  historico: async (itemId: number, params: FiltrosHistorico & Paginacao) =>
    (await api.get<HistoricoPreco>(rota + '/item/' + itemId + '/historico', { params })).data,
  criar: async (dados: CriarPreco) => (await api.post<Preco>(rota, dados)).data,
  atualizar: async (id: number, dados: EditarPreco) => (await api.patch<Preco>(rota + '/' + id, dados)).data,
  excluir: async (id: number) => { await api.delete(rota + '/' + id); },
};