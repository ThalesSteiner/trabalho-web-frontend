export interface Custo {
  id: number;
  dataCusto: string;
  lojaId: number;
  categoriaCustoId: number;
  valor: number;
  descricao: string | null;
}

export type SalvarCusto = Omit<Custo, 'id' | 'descricao'> & { descricao?: string };

export interface FiltrosCusto {
  lojaId?: number;
  categoriaCustoId?: number;
  de?: string;
  ate?: string;
}

export interface ResumoCusto {
  quantidadeDespesas: number;
  totalGasto: number;
}

export interface ResumoPorCategoria extends ResumoCusto {
  categoriaCustoId: number;
  categoria: string;
}

export interface OpcaoCusto {
  id: number;
  nome: string;
}
