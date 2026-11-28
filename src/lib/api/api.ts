import axios from 'axios';
import { tokenStorage } from './token';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

api.interceptors.request.use((config) => {
  const token = tokenStorage.obter();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const rotaDeLogin = error.config?.url?.includes('/auth/login');
    if (error.response?.status === 401 && !rotaDeLogin) {
      tokenStorage.remover();
      window.location.assign('/login');
    }
    return Promise.reject(error);
  },
);
