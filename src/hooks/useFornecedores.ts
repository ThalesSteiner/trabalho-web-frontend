import { useEffect, useState } from 'react';
import { mensagemDeErro } from '@/lib/api/erro';
import { fornecedorService } from '@/services/fornecedor/fornecedor.service';
import type { FiltrosFornecedor, PaginaFornecedores, SalvarFornecedor } from '@/data/fornecedor/fornecedor.types';
const LIMITE = 5;

export function useFornecedores(){
  const [filtros, setFiltros] = useState<FiltrosFornecedor>({});
  const [pagina, setPagina] = useState(1);
  const [fornecedores, setFornecedores] = useState<PaginaFornecedores | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [versao, setVersao] = useState(0);
  const [salvando, setSalvando] = useState(false);
  const [erroAcao, setErroAcao] = useState<string | null>(null);

  useEffect(() => {//ROOK 
    fornecedorService.listar({ ...filtros, page: pagina, limit: LIMITE }).then((resposta) => {
        setErro(null);
        setFornecedores(resposta);
      }).catch((falha) => setErro(mensagemDeErro(falha))).finally(() => setCarregando(false));
  }, [filtros, pagina, versao]);

  function aplicarFiltros(novosFiltros: FiltrosFornecedor){
    setCarregando(true);
    setFiltros(novosFiltros);
    setPagina(1);
  }

  function mudarPagina(novaPagina: number){
    setCarregando(true);
    setPagina(novaPagina);
  }

  return { aplicarFiltros, fornecedores, mudarPagina, carregando, erro };
  async function executar(acao: () => Promise<unknown>, aoSucesso?: () => void){
    setSalvando(true);
    setErroAcao(null);
    try {
      await acao();
      aoSucesso?.();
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

  function salvar(dados: SalvarFornecedor, id?: number){
    return executar(() =>
      id === undefined ? fornecedorService.criar(dados) : fornecedorService.atualizar(id, dados));
  }

  function excluir(id: number){
    const eraUnicoDaPagina = fornecedores?.dados.length === 1 && pagina > 1;
    return executar( () => fornecedorService.excluir(id), () => { if (eraUnicoDaPagina) setPagina((atual) => atual - 1); });
  }

  function limparErroAcao(){
    setErroAcao(null);
  }

 return { aplicarFiltros, fornecedores, mudarPagina, carregando, erro, salvar, excluir, salvando, erroAcao, limparErroAcao };

  }
