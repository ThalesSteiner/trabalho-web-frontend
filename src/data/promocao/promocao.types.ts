export const tiposCadastraveis = ['DESCONTO', 'DINHEIRO', 'PRECO_FIXO', 'LEVE_PAGUE'] as const;
export type TipoPromocao = typeof tiposCadastraveis[number];
export interface OpcaoTipo { id: string; nome: string }

export interface Promocao {
  id: number;
  itemId: number;
  tipoPromocaoId: TipoPromocao;
  nome: string;
  valor: number | string | null;
  qtdLeve: number | null;
  qtdPague: number | null;
}

export interface CriarPromocao {
  itemId: number;
  nome: string;
  tipoPromocaoId: TipoPromocao;
  valor?: number;
  qtdLeve?: number;
  qtdPague?: number;
}

export type EditarPromocao = Partial<Omit<CriarPromocao, 'itemId'>>;
export interface FiltrosPromocao { itemId?: number; tipoPromocaoId?: TipoPromocao }