import { api } from '@/lib/api/api';
import type { ListaPaginada, Paginacao } from '@/data/comum/paginacao.types';
import type {
  BaixaEstoque,
  CoberturaEstoque,
  EntradaEstoque,
  FiltrosEstoque,
  FiltrosRelatorioEstoque,
  LoteEstoque,
  ResultadoBaixa,
  ResultadoDescarte,
  ValorEstoqueLoja,
} from '@/data/estoque/estoque.types';
export const estoqueService = {
  listar: async (filtros: FiltrosEstoque & Paginacao) =>
    (await api.get<ListaPaginada<LoteEstoque>>('/estoque', { params: filtros })).data,
  valorPorLoja: async (filtros: FiltrosRelatorioEstoque & Paginacao) =>
    (await api.get<ListaPaginada<ValorEstoqueLoja>>('/estoque/valor', { params: filtros })).data,
  cobertura: async (filtros: FiltrosRelatorioEstoque & Paginacao) =>
    (await api.get<ListaPaginada<CoberturaEstoque>>('/estoque/cobertura', { params: filtros })).data,
  registrarEntrada: async (dados: EntradaEstoque) => {
    await api.post('/estoque/entrada', dados);
  },
  registrarBaixa: async (dados: BaixaEstoque) => (await api.post<ResultadoBaixa>('/estoque/baixa', dados)).data,
  descartarVencidos: async (lojaId: number) =>
    (await api.post<ResultadoDescarte>('/estoque/descarte-vencidos', { lojaId })).data,
};