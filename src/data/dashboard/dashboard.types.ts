export type { ListaPaginada, Paginacao } from '@/data/comum/paginacao.types';
export interface FiltrosDashboard {
  lojaId?: number;
  de?: string;
  ate?: string;
}
export interface ResumoVendas {
  quantidadePedidos: number;
  faturamento: number;
  ticketMedio: number;
}
export interface ItemMaisVendido {
  itemId: number;
  item: string;
  categoria: string;
  quantidade: number;
  faturamento: number;
}
export interface VendasPorLoja {
  lojaId: number;
  loja: string;
  quantidadePedidos: number;
  faturamento: number;
}
export interface VendasPorDia {
  dia: string;
  quantidadePedidos: number;
  faturamento: number;
}