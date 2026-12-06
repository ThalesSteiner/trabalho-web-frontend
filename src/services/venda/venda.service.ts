import { api } from '@/lib/api/api';
import type { ListaPaginada, Paginacao } from '@/data/comum/paginacao.types';
import type { FiltrosVenda, Venda, VendaDetalhe } from '@/data/venda/venda.types';

const rota = '/vendas';

export const vendaService = {
  listar: async (params: FiltrosVenda & Paginacao) =>
    (await api.get<ListaPaginada<Venda>>(rota, { params })).data,
  buscarPorId: async (id: number) => (await api.get<VendaDetalhe>(rota + '/' + id)).data,
};
