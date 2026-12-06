import type { Perfil } from '@/data/auth/auth.types';

export interface UsuarioCadastro {
  id: string;
  nome: string;
  cpf: string | null;
  email: string;
  perfil: Perfil;
  lojaId: number | null;
  cargo: string | null;
  criadoEm: string;
}

export interface SalvarUsuario {
  nome: string;
  email: string;
  perfil: Perfil;
  senha?: string;
  cpf?: string;
  lojaId?: number;
  cargo?: string;
}

export interface FiltrosUsuario {
  nome?: string;
  email?: string;
  perfil?: Perfil;
}
