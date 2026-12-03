import { useEffect, useState } from 'react';
import { mensagemDeErro } from '@/lib/api/erro';
import { pedidoCompraService } from '@/services/pedido-compra/pedido-compra.service';
import type { CriarPedidoCompra, EditarPedidoCompra, FiltrosPedidoCompra, PaginaPedidosCompra } from '@/data/pedido-compra/pedido-compra.types';

const limite = 10;

export function usePedidosCompra(){
  const [filtros, setFiltros] = useState<FiltrosPedidoCompra>({});
  const [pagina, setPagina] = useState(1);
  const [versao, setVersao] = useState(0);
  const [pedidos, setPedidos] = useState<PaginaPedidosCompra | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [salvando, setSalvando] = useState(false);
  const [erroAcao, setErroAcao] = useState<string | null>(null);

  useEffect(() => {
    pedidoCompraService.listar({ ...filtros, page: pagina, limit: limite }).then((resposta) =>{
        setErro(null);
        setPedidos(resposta);
      }).catch((deupau) => setErro(mensagemDeErro(deupau))).finally(() => setCarregando(false));
  }, [filtros, pagina, versao]);

  function aplicarFiltros(novosFiltros: FiltrosPedidoCompra){
    setCarregando(true);
    setFiltros(novosFiltros);
    setPagina(1);
  }

  function mudarPagina(novaPagina: number){
    setCarregando(true);
    setPagina(novaPagina);
  }

  async function executar(acao: () => Promise<unknown>){
    setSalvando(true);
    setErroAcao(null);
    try {
      await acao();
      setCarregando(true);
      setVersao((atual) => atual + 1);
      return true;
    } catch (deupau){
      setErroAcao(mensagemDeErro(deupau));
      return false;
    } finally{
      setSalvando(false);
    }
  }

  const criar = (dados: CriarPedidoCompra) => executar(() => pedidoCompraService.criar(dados));
  const editar = (id: number, dados: EditarPedidoCompra) =>
    executar(() => pedidoCompraService.atualizar(id, dados));
  const excluir = (id: number) => executar(() => pedidoCompraService.excluir(id));

  function limparErroAcao() {
    setErroAcao(null);
  }

  return {
    aplicarFiltros, pedidos, mudarPagina, carregando, erro,
    criar, editar, excluir, salvando, erroAcao, limparErroAcao
  };
}
