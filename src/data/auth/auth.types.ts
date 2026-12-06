export type Perfil = 'ADMIN' | 'FUNCIONARIO' | 'CLIENTE';

export interface LoginRequest {
  email: string;
  senha: string;
}

export interface RegistrarRequest {
  nome: string;
  cpf?: string;
  email: string;
  senha: string;
}

export interface LoginResponse {
  token: string;
}

export interface Usuario {
  id: string;
  nome: string;
  email?: string;
  perfil?: string;
}
