import { api } from '@/lib/api/api';
import type { ListaPaginada, Paginacao } from '@/data/comum/paginacao.types';
import type { FiltrosUsuario, SalvarUsuario, UsuarioCadastro } from '@/data/usuario/usuario.types';

const rota = '/usuarios';

export const usuarioService = {
  listar: async (params: FiltrosUsuario & Paginacao) =>
    (await api.get<ListaPaginada<UsuarioCadastro>>(rota, { params })).data,
  buscarPorId: async (id: string) => (await api.get<UsuarioCadastro>(rota + '/' + id)).data,
  criar: async (dados: SalvarUsuario) => (await api.post<UsuarioCadastro>(rota, dados)).data,
  atualizar: async (id: string, dados: SalvarUsuario) => (await api.patch<UsuarioCadastro>(rota + '/' + id, dados)).data,
  excluir: async (id: string) => { await api.delete(rota + '/' + id); },
};
