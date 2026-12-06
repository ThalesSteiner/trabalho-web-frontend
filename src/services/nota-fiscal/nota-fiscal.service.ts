import { api } from '@/lib/api/api';
import type { ListaPaginada, Paginacao } from '@/data/comum/paginacao.types';
import type { FiltrosNota, NotaDetalhe, NotaFiscal } from '@/data/nota-fiscal/nota-fiscal.types';

const rota = '/notas-fiscais';

export const notaFiscalService = {
  listar: async (params: FiltrosNota & Paginacao) =>
    (await api.get<ListaPaginada<NotaFiscal>>(rota, { params })).data,
  buscarPorChave: async (chave: string) => (await api.get<NotaDetalhe>(rota + '/chave/' + chave)).data,
};
