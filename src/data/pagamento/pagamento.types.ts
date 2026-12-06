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

export interface FormaPagamento {
  id: number;
  nome: string;
}

export interface FiltrosPagamento {
  status?: StatusPagamento;
  lojaId?: number;
  de?: string;
  ate?: string;
}
