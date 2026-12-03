export interface PedidoCompra {
  id: number;
  dataRecebimento: string;
  lojaId: number;
  itemId: number;
  fornecedorId: number;
  funcionarioId: number;
  quantidade: number;
  custoUnitario: number;
}

export interface CriarPedidoCompra {
  lojaId: number;
  itemId: number;
  fornecedorId: number;
  quantidade: number;
  custoUnitario: number;
  lote: string;
  dataValidade?: string;
}

export interface EditarPedidoCompra {
  fornecedorId?: number;
  custoUnitario?: number;
}

export interface FiltrosPedidoCompra {
  lojaId?: number;
  itemId?: number;
  fornecedorId?: number;
  quantidadeMin?: number;
  quantidadeMax?: number;
}

export interface PaginaPedidosCompra {
  dados: PedidoCompra[];
  total: number;
  pagina: number;
  limite: number;
  totalPaginas: number;
}

export interface OpcaoPedidoCompra {
  id: number;
  nome: string;
}

export interface OpcoesPedidoCompra {
  lojas: OpcaoPedidoCompra[];
  itens: OpcaoPedidoCompra[];
  fornecedores: OpcaoPedidoCompra[];
}
