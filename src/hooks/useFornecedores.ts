import { useEffect, useState } from 'react';
import { mensagemDeErro } from '@/lib/api/erro';
import { fornecedorService } from '@/services/fornecedor/fornecedor.service';
import type { FiltrosFornecedor, PaginaFornecedores } from '@/data/fornecedor/fornecedor.types';
const limite = 5;

export function useFornecedores() {
  const [filtros, setFiltros] = useState<FiltrosFornecedor>({});
  const [pagina, setPagina] = useState(1);
  const [fornecedores, setFornecedores] = useState<PaginaFornecedores | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {//ROOK 
    fornecedorService.listar({ ...filtros, page: pagina, limit: limite }).then((resposta) => {
        setErro(null);
        setFornecedores(resposta);
      }).catch((falha) => setErro(mensagemDeErro(falha))).finally(() => setCarregando(false));
  }, [filtros, pagina]);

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
}
