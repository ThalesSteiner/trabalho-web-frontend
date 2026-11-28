import { api } from '@/lib/api/api';
import type { LoginRequest, LoginResponse, Usuario } from '@/data/auth/auth.types';

export const authService = {
  login: async (dados: LoginRequest) => (await api.post<LoginResponse>('/auth/login', dados)).data,
  me: async () => (await api.get<Usuario>('/auth/me')).data,
};
