import { useEffect, useState } from 'react';
import { mensagemDeErro } from '@/lib/api/erro';
import { estoqueService } from '@/services/estoque/estoque.service';
import type { ListaPaginada } from '@/data/comum/paginacao.types';
import type { FiltrosEstoque, LoteEstoque } from '@/data/estoque/estoque.types';
const LIMITE = 10;
export function useLotesEstoque() {
  const [filtros, setFiltros] = useState<FiltrosEstoque>({});
  const [pagina, setPagina] = useState(1);
  const [versao, setVersao] = useState(0);
  const [lotes, setLotes] = useState<ListaPaginada<LoteEstoque> | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  useEffect(() => {
    estoqueService
      .listar({ ...filtros, page: pagina, limit: LIMITE })
      .then((resposta) => {
        setErro(null);
        setLotes(resposta);
      })
      .catch((falha) => setErro(mensagemDeErro(falha)))
      .finally(() => setCarregando(false));
  }, [filtros, pagina, versao]);
  function aplicarFiltros(novosFiltros: FiltrosEstoque) {
    setCarregando(true);
    setFiltros(novosFiltros);
    setPagina(1);
  }
  function mudarPagina(novaPagina: number) {
    setCarregando(true);
    setPagina(novaPagina);
  }
  function recarregar() {
    setCarregando(true);
    setVersao((atual) => atual + 1);
  }
  return { filtros, aplicarFiltros, lotes, mudarPagina, recarregar, carregando, erro };
}