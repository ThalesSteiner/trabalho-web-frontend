import { api } from '@/lib/api/api';
import type { Paginacao } from '@/data/comum/paginacao.types';
import type { CriarPedidoCompra, EditarPedidoCompra, FiltrosPedidoCompra, PaginaPedidosCompra, PedidoCompra } from '@/data/pedido-compra/pedido-compra.types';

const rota = '/pedidos-compras'; //mesma coisa do fornecedor básicamente, inclusive abaixo do limite e pagina

export const pedidoCompraService = {
  listar: async ({ page, limit, ...filtros }: FiltrosPedidoCompra & Paginacao) =>
    (await api.get<PaginaPedidosCompra>(rota, { params: { ...filtros, pagina: page, limite: limit } })).data,
  buscarPorId: async (id: number) => (await api.get<PedidoCompra>(rota + '/' + id)).data,
  criar: async (dados: CriarPedidoCompra) => (await api.post<PedidoCompra>(rota, dados)).data,
  atualizar: async (id: number, dados: EditarPedidoCompra) =>
    (await api.patch<PedidoCompra>(rota + '/' + id, dados)).data,
  excluir: async (id: number) => { await api.delete(rota + '/' + id); },
};
