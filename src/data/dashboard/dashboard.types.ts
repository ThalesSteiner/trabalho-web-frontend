export interface FiltrosDashboard {
  lojaId?: number;
  de?: string;
  ate?: string;
}
export interface Paginacao {
  page: number;
  limit: number;
}
export interface ListaPaginada<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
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