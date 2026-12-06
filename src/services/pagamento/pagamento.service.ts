import { api } from '@/lib/api/api';
import type { ListaPaginada, Paginacao } from '@/data/comum/paginacao.types';
import type { FiltrosPagamento, FormaPagamento, Pagamento } from '@/data/pagamento/pagamento.types';

const rota = '/pagamentos';

export const pagamentoService = {
  listar: async (params: FiltrosPagamento & Paginacao) =>
    (await api.get<ListaPaginada<Pagamento>>(rota, { params })).data,
  listarFormas: async () => (await api.get<ListaPaginada<FormaPagamento>>(rota + '/formas')).data,
  estornar: async (id: string) => (await api.post<Pagamento>(rota + '/' + id + '/estornar')).data,
};
