const CHAVE = 'token';

export const tokenStorage = {
  obter: () => localStorage.getItem(CHAVE),
  salvar: (token: string) => localStorage.setItem(CHAVE, token),
  remover: () => localStorage.removeItem(CHAVE),
};
