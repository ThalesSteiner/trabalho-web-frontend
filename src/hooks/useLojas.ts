import { useEffect, useState } from 'react';
import { mensagemDeErro } from '@/lib/api/erro';
import { lojaService } from '@/services/loja/loja.service';
import type { ListaPaginada } from '@/data/comum/paginacao.types';
import type { FiltrosLoja, Loja, SalvarLoja } from '@/data/loja/loja.types';
const LIMITE = 10;
export function useLojas() {
  const [filtros, setFiltros] = useState<FiltrosLoja>({});
  const [pagina, setPagina] = useState(1);
  const [versao, setVersao] = useState(0);
  const [lojas, setLojas] = useState<ListaPaginada<Loja> | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [salvando, setSalvando] = useState(false);
  const [erroAcao, setErroAcao] = useState<string | null>(null);
  useEffect(() => {
    lojaService
      .listar({ ...filtros, page: pagina, limit: LIMITE })
      .then((resposta) => {
        setErro(null);
        setLojas(resposta);
      })
      .catch((falha) => setErro(mensagemDeErro(falha)))
      .finally(() => setCarregando(false));
  }, [filtros, pagina, versao]);
  function aplicarFiltros(novosFiltros: FiltrosLoja) {
    setCarregando(true);
    setFiltros(novosFiltros);
    setPagina(1);
  }
  function mudarPagina(novaPagina: number) {
    setCarregando(true);
    setPagina(novaPagina);
  }
  async function executar(acao: () => Promise<unknown>) {
    setSalvando(true);
    setErroAcao(null);
    try {
      await acao();
      setCarregando(true);
      setVersao((atual) => atual + 1);
      return true;
    } catch (falha) {
      setErroAcao(mensagemDeErro(falha));
      return false;
    } finally {
      setSalvando(false);
    }
  }
  function salvar(dados: SalvarLoja, id?: number) {
    return executar(() => (id === undefined ? lojaService.criar(dados) : lojaService.atualizar(id, dados)));
  }
  function excluir(id: number) {
    return executar(() => lojaService.excluir(id));
  }
    function limparErroAcao() {
    setErroAcao(null);
  }
  return {
    filtros,
    aplicarFiltros,
    lojas,
    mudarPagina,
    carregando,
    erro,
    salvar,
    excluir,
    salvando,
    erroAcao,
    limparErroAcao,
  };
}