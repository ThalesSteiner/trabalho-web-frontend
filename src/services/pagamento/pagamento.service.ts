import { api } from '@/lib/api/api';
import type { ListaPaginada, Paginacao } from '@/data/comum/paginacao.types';
import type { EditarPagamento, FiltrosPagamento, FormaPagamento, NovoPagamento, Pagamento, PagamentoDetalhe } from '@/data/pagamento/pagamento.types';

const rota = '/pagamentos';

export const pagamentoService = {
  listar: async (params: FiltrosPagamento & Paginacao) =>
    (await api.get<ListaPaginada<Pagamento>>(rota, { params })).data,
  listarFormas: async () => (await api.get<ListaPaginada<FormaPagamento>>(rota + '/formas')).data,
  buscarPorId: async (id: string) => (await api.get<PagamentoDetalhe>(rota + '/' + id)).data,
  criar: async (dados: NovoPagamento) => (await api.post<Pagamento>(rota, dados)).data,
  atualizar: async (id: string, dados: EditarPagamento) => (await api.patch<Pagamento>(rota + '/' + id, dados)).data,
  excluir: async (id: string) => { await api.delete(rota + '/' + id); },
  estornar: async (id: string) => (await api.post<Pagamento>(rota + '/' + id + '/estornar')).data,
};
