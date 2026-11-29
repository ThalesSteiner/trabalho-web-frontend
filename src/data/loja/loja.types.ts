export interface Loja {
  id: number;
  nomeLoja: string;
  nomeCondominio: string | null;
  latitude: number | null;
  longitude: number | null;
}
export interface FiltrosLoja {
  nome?: string;
  condominio?: string;
}
export interface SalvarLoja {
  nomeLoja: string;
  nomeCondominio?: string;
  latitude?: number;
  longitude?: number;
}