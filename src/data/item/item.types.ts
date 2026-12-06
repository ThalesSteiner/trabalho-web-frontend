import type { ListaPaginada } from '@/data/comum/paginacao.types';

export interface Item {
  id: number;
  nome: string;
  categoria: string | null;
}
export type ListaItens = ListaPaginada<Item>;

export interface SalvarItem {
  nome: string;
  categoria?: string;
}

export interface FiltrosItem {
  nome?: string;
  categoria?: string;
}
