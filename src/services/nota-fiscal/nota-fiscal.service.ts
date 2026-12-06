import { api } from '@/lib/api/api';
import type { ListaPaginada, Paginacao } from '@/data/comum/paginacao.types';
import type { EditarNota, FiltrosNota, NotaDetalhe, NotaFiscal } from '@/data/nota-fiscal/nota-fiscal.types';

const rota = '/notas-fiscais';

export const notaFiscalService = {
  listar: async (params: FiltrosNota & Paginacao) =>
    (await api.get<ListaPaginada<NotaFiscal>>(rota, { params })).data,
  buscarPorUuid: async (uuid: string) => (await api.get<NotaDetalhe>(rota + '/' + uuid)).data,
  atualizar: async (uuid: string, dados: EditarNota) => (await api.patch<NotaDetalhe>(rota + '/' + uuid, dados)).data,
  excluir: async (uuid: string) => { await api.delete(rota + '/' + uuid); },
  buscarPorChave: async (chave: string) => (await api.get<NotaDetalhe>(rota + '/chave/' + chave)).data,
};
