export interface Venda {
  id: number;
  dataHoraVenda: string;
  quantidade: number;
  valorPago: number;
  loja: string;
  item: string;
  cliente: string;
  formaPagamento: string;
  notaNumero: string | null;
}

export interface FiltrosVenda {
  lojaId?: number;
  de?: string;
  ate?: string;
}
