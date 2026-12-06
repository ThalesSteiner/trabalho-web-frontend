export interface LojaCatalogo {
  id: number;
  nomeLoja: string;
  nomeCondominio: string | null;
}

export type TipoPromocao = 'DESCONTO' | 'DINHEIRO' | 'PRECO_FIXO' | 'LEVE_PAGUE';

export interface PromocaoCatalogo {
  tipo: TipoPromocao;
  nome: string;
  valor: number | null;
  qtdLeve: number | null;
  qtdPague: number | null;
}

export interface ItemCatalogo {
  id: number;
  nome: string;
  categoria: string | null;
  preco: number;
  estoque: number;
  promocao: PromocaoCatalogo | null;
}

export interface FiltrosCatalogo {
  lojaId?: number;
  nome?: string;
  categoria?: string;
  disponiveis?: boolean;
}
