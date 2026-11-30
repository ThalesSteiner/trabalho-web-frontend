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