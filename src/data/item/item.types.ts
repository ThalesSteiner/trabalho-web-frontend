export interface Item {
  id: number;
  nome: string;
  categoria: string | null;
}
export interface ListaItens {
  data: Item[];
  total: number;
}

export interface SalvarItem {
  nome: string;
  categoria?: string;
}

export interface FiltrosItem {
  nome?: string;
  categoria?: string;
}
