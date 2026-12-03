import { api } from '@/lib/api/api';
import type { Paginacao } from '@/data/comum/paginacao.types';
import type { FiltrosFornecedor, PaginaFornecedores } from '@/data/fornecedor/fornecedor.types';

const rota = '/fornecedores'; //ou é isso ou fornecedor, só pra caso der erro

export const fornecedorService = { //aqui serve para traduzir limit pra limite, comunicação do front e back
  listar: async ({ page, limit, ...filtros }: FiltrosFornecedor & Paginacao) =>
    (await api.get<PaginaFornecedores>(rota, { params: { ...filtros, pagina: page, limite: limit } })).data,
};
