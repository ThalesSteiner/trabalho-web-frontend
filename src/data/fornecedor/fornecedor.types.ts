//aqui são os formatos dos dados que são enviados quando falamos de fornecedor
export interface Fornecedor {
  id: number;
  razaoSocial: string;
  cnpj: string;
  categorias: string[];
}

export interface FiltrosFornecedor {
  razaoSocial?: string;
  cnpj?: string;
  categoria?: string;
}

export interface PaginaFornecedores {
  dados: Fornecedor[];
  total: number;
  pagina: number;
  limite: number;
  totalPaginas: number;
}

export interface SalvarFornecedor {
  razaoSocial: string;
  cnpj: string;
  categorias: string[];
}
