import { api } from '@/lib/api/api';
import type { Paginacao } from '@/data/comum/paginacao.types';
import type { ListaItens } from '@/data/item/item.types';
export const itemService = {
  listar: async (filtros: Paginacao) => (await api.get<ListaItens>('/itens', { params: filtros })).data,
};