export interface Item {
  id: number;
  nome: string;
  categoria: string;
}
export interface ListaItens {
  data: Item[];
  total: number;
}