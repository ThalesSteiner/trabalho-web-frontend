import { api } from '@/lib/api/api';
import type { LoginRequest, LoginResponse, RegistrarRequest, Usuario } from '@/data/auth/auth.types';

export const authService = {
  login: async (dados: LoginRequest) => (await api.post<LoginResponse>('/auth/login', dados)).data,
  registrar: async (dados: RegistrarRequest) => (await api.post<LoginResponse>('/auth/registrar', dados)).data,
  me: async () => (await api.get<Usuario>('/auth/me')).data,
};
