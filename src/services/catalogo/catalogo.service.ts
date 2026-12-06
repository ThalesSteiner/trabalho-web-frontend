import { api } from '@/lib/api/api';
import type { ListaPaginada, Paginacao } from '@/data/comum/paginacao.types';
import type { FiltrosCatalogo, ItemCatalogo, LojaCatalogo } from '@/data/catalogo/catalogo.types';

const rota = '/catalogo/lojas';

export const catalogoService = {
  listarLojas: async (params: Paginacao) => (await api.get<ListaPaginada<LojaCatalogo>>(rota, { params })).data,
  listarItens: async (params: FiltrosCatalogo & Paginacao) => {
    if (!params.lojaId) return { data: [], total: 0, page: 1, limit: params.limit };
    const resposta = await api.get<ListaPaginada<ItemCatalogo>>(rota + '/' + params.lojaId + '/itens', { params });
    return resposta.data;
  },
};
