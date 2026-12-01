import { api } from '@/lib/api/api';
import type { ListaPaginada, Paginacao } from '@/data/comum/paginacao.types';
import type { CriarPromocao, EditarPromocao, FiltrosPromocao, OpcaoTipo, Promocao } from '@/data/promocao/promocao.types';

const rota = '/promocoes';

export const promocaoService = {
  listar: async (params: FiltrosPromocao & Paginacao) => (await api.get<ListaPaginada<Promocao>>(rota, { params })).data,
  buscarPorId: async (id: number) => (await api.get<Promocao>(rota + '/' + id)).data,
  tipos: async (params: Paginacao & { id?: string; nome?: string }) =>
    (await api.get<ListaPaginada<OpcaoTipo>>(rota + '/tipos', { params })).data,
  criar: async (dados: CriarPromocao) => (await api.post<Promocao>(rota, dados)).data,
  atualizar: async (id: number, dados: EditarPromocao) => (await api.patch<Promocao>(rota + '/' + id, dados)).data,
  excluir: async (id: number) => { await api.delete(rota + '/' + id); },
};
