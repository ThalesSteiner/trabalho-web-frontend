export interface Paginacao {
  page: number;
  limit: number;
}
export interface ListaPaginada<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}