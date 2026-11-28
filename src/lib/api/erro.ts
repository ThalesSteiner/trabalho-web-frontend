import { isAxiosError } from 'axios';

export function mensagemDeErro(erro: unknown): string {
  if (isAxiosError(erro)) {
    if (!erro.response) return 'Não foi possível conectar à API.';
    const mensagem = erro.response.data?.message;
    if (Array.isArray(mensagem)) return mensagem.join(', ');
    if (typeof mensagem === 'string') return mensagem;
    return `Erro ${erro.response.status}.`;
  }
  return 'Erro inesperado.';
}
