export interface CategoriaCusto {
  id: number;
  nome: string;
}

export interface FiltrosCategoriaCusto {
  id?: number;
  nome?: string;
}

export type SalvarCategoriaCusto = Pick<CategoriaCusto, 'nome'>;
