export interface NotaFiscal {
  id: number;
  uuid: string;
  numero: string | null;
  chaveAcesso: string | null;
  emitidaEm: string | null;
  cancelada: boolean;
}

export interface ItemNota {
  item: string;
  quantidade: number;
  valorPago: number;
}

export interface NotaDetalhe extends NotaFiscal {
  loja: string;
  formaPagamento: string;
  total: number;
  itens: ItemNota[];
}

export interface EditarNota {
  numero?: string;
  chaveAcesso?: string;
  cancelada?: boolean;
}

export interface FiltrosNota {
  numero?: string;
  lojaId?: number;
  de?: string;
  ate?: string;
}
