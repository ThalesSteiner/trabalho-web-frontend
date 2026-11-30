export interface FiltrosEstoque {
  lojaId?: number;
  itemId?: number;
  validadeAte?: string;
}
export interface FiltrosRelatorioEstoque {
  lojaId?: number;
  itemId?: number;
  categoria?: string;
}
export interface LoteEstoque {
  lojaId: number;
  loja: string;
  itemId: number;
  item: string;
  lote: string;
  quantidade: number;
  dataValidade: string | null;
  dataReferencia: string;
}
export interface ValorEstoqueLoja {
  lojaId: number;
  loja: string;
  quantidade: number;
  valor: number;
}
export interface CoberturaEstoque {
  lojaId: number;
  loja: string;
  itemId: number;
  item: string;
  estoque: number;
  mediaDiaria: number;
  diasCobertura: number | null;
}
export interface EntradaEstoque {
  lojaId: number;
  itemId: number;
  lote: string;
  dataValidade?: string;
  quantidade: number;
}
export interface BaixaEstoque {
  lojaId: number;
  itemId: number;
  quantidade: number;
}
export interface ResultadoBaixa {
  retiradas: {
    dataReferencia: string;
    lote: string;
    quantidade: number;
  }[];
  quantidadeRestante: number;
}
export interface LoteDescartado {
  itemId: number;
  item: string;
  lote: string;
  dataValidade: string;
  quantidade: number;
  perda: number;
}
export interface ResultadoDescarte {
  lotes: LoteDescartado[];
  quantidadeTotal: number;
  perdaTotal: number;
}