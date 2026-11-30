import { useEffect, useState } from 'react';
import { mensagemDeErro } from '@/lib/api/erro';
import { estoqueService } from '@/services/estoque/estoque.service';
import type { ListaPaginada } from '@/data/comum/paginacao.types';
import type { CoberturaEstoque, FiltrosRelatorioEstoque, ValorEstoqueLoja } from '@/data/estoque/estoque.types';
const LIMITE = 5;
export function useRelatoriosEstoque() {
  const [filtros, setFiltros] = useState<FiltrosRelatorioEstoque>({});
  const [paginaValor, setPaginaValor] = useState(1);
  const [paginaCobertura, setPaginaCobertura] = useState(1);
  const [valor, setValor] = useState<ListaPaginada<ValorEstoqueLoja> | null>(null);
  const [cobertura, setCobertura] = useState<ListaPaginada<CoberturaEstoque> | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  useEffect(() => {
    Promise.all([
      estoqueService.valorPorLoja({ ...filtros, page: paginaValor, limit: LIMITE }),
      estoqueService.cobertura({ ...filtros, page: paginaCobertura, limit: LIMITE }),
    ])
      .then(([valor, cobertura]) => {
        setErro(null);
        setValor(valor);
        setCobertura(cobertura);
      })
      .catch((falha) => setErro(mensagemDeErro(falha)))
      .finally(() => setCarregando(false));
  }, [filtros, paginaValor, paginaCobertura]);
  function aplicarFiltros(novosFiltros: FiltrosRelatorioEstoque) {
    setCarregando(true);
    setFiltros(novosFiltros);
    setPaginaValor(1);
    setPaginaCobertura(1);
  }
  function mudarPaginaValor(pagina: number) {
    setCarregando(true);
    setPaginaValor(pagina);
  }
  function mudarPaginaCobertura(pagina: number) {
    setCarregando(true);
    setPaginaCobertura(pagina);
  }
  return {
    filtros,
    aplicarFiltros,
    valor,
    cobertura,
    mudarPaginaValor,
    mudarPaginaCobertura,
    carregando,
    erro,
  };
}