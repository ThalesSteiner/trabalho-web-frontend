import { api } from '@/lib/api/api';
import type { ListaPaginada, Paginacao } from '@/data/comum/paginacao.types';
import type { CategoriaCusto, FiltrosCategoriaCusto, SalvarCategoriaCusto } from '@/data/categoria-custo/categoria-custo.types';

const rota = '/categorias-custo';

export const categoriaCustoService = {
  listar: async (params: FiltrosCategoriaCusto & Paginacao) =>
    (await api.get<ListaPaginada<CategoriaCusto>>(rota, { params })).data,
  buscarPorId: async (id: number) => (await api.get<CategoriaCusto>(rota + '/' + id)).data,
  criar: async (dados: SalvarCategoriaCusto) => (await api.post<CategoriaCusto>(rota, dados)).data,
  atualizar: async (id: number, dados: SalvarCategoriaCusto) => (await api.patch<CategoriaCusto>(rota + '/' + id, dados)).data,
  excluir: async (id: number) => { await api.delete(rota + '/' + id); },
};
