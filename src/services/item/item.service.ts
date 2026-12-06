import { api } from '@/lib/api/api';
import type { Paginacao } from '@/data/comum/paginacao.types';
import type { Item, ListaItens, SalvarItem } from '@/data/item/item.types';

const rota = '/itens';

export const itemService = {
  listar: async (filtros: Paginacao) => (await api.get<ListaItens>('/itens', { params: filtros })).data,
  buscarPorId: async (id: number) => (await api.get<Item>(rota + '/' + id)).data,
  criar: async (dados: SalvarItem) => (await api.post<Item>(rota, dados)).data,
  atualizar: async (id: number, dados: SalvarItem) => (await api.patch<Item>(rota + '/' + id, dados)).data,
  excluir: async (id: number) => { await api.delete(rota + '/' + id); },
};
