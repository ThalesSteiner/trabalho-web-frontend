import type { ListaPaginada } from '@/data/comum/paginacao.types';

export interface Preco {
  id: number;
  itemId: number;
  lojaId: number;
  valor: number | string;
  inicioVigencia: string;
  fimVigencia: string | null;
}

export interface CriarPreco {
  itemId: number;
  lojaId: number;
  valor: number;
  inicioVigencia: string;
  fimVigencia: string | null;
}

export type EditarPreco = Partial<Pick<CriarPreco, 'valor' | 'inicioVigencia' | 'fimVigencia'>>;
export interface FiltrosPreco { itemId?: number; lojaId?: number; valor?: number }
export type FiltrosHistorico = Omit<FiltrosPreco, 'itemId'>;
export interface HistoricoPreco extends ListaPaginada<Preco> {
  item: { id: number; nome: string };
}