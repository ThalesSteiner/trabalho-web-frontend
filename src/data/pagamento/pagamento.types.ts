import type { StatusPagamento } from '@/components/comum/StatusBadge';

export interface Pagamento {
  id: string;
  lojaId: number;
  formaPagamentoId: number;
  valor: number;
  status: StatusPagamento;
  motivo: string | null;
  criadoEm: string;
  notaNumero: number | null;
}

export interface PagamentoDetalhe extends Pagamento {
  codigoTransacao: string | null;
  processadoEm: string | null;
  notaChave: string | null;
  itens: { itemId: number; quantidade: number; valorUnitario: number; valorPago: number }[];
}

export interface FormaPagamento {
  id: number;
  nome: string;
}

export interface NovoPagamento {
  lojaId: number;
  formaPagamentoId: number;
  itens: { itemId: number; quantidade: number }[];
}

export interface EditarPagamento {
  formaPagamentoId?: number;
  status?: StatusPagamento;
  codigoTransacao?: string;
  motivo?: string;
}

export interface FiltrosPagamento {
  status?: StatusPagamento;
  lojaId?: number;
  de?: string;
  ate?: string;
}
