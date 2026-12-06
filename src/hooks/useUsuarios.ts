import { useState } from 'react';
import { paraLinhaUsuario } from '@/data/usuario/usuario.mapper';
import type { FiltrosUsuario, SalvarUsuario, UsuarioCadastro } from '@/data/usuario/usuario.types';
import type { Perfil } from '@/data/auth/auth.types';
import { mensagemDeErro } from '@/lib/api/erro';
import { usuarioService } from '@/services/usuario/usuario.service';
import { useListaPaginada } from './useListaPaginada';
import { useOpcoesLojas } from './useOpcoesLojas';

type Acao = { tipo: 'criar' } | { tipo: 'editar'; item: UsuarioCadastro } | { tipo: 'excluir'; id: string; nome: string };

export function useUsuarios() {
  const [filtros, setFiltros] = useState<FiltrosUsuario>({});
  const lista = useListaPaginada(usuarioService.listar, filtros);
  const lojas = useOpcoesLojas();
  const [acao, setAcao] = useState<Acao | null>(null);
  const [ocupado, setOcupado] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [aviso, setAviso] = useState('');

  function abrir(nova: Acao | null) {
    setAviso('');
    setErro(null);
    setAcao(nova);
  }

  async function executar(operacao: () => Promise<void>) {
    setAviso('');
    setErro(null);
    setOcupado(true);
    try {
      await operacao();
    } catch (falha) {
      setErro(mensagemDeErro(falha));
    } finally {
      setOcupado(false);
    }
  }

  function filtrar(campos?: FormData) {
    const nome = String(campos?.get('nome') ?? '').trim();
    const email = String(campos?.get('email') ?? '').trim();
    const perfil = String(campos?.get('perfil') ?? '') as Perfil | '';
    setFiltros({ nome: nome || undefined, email: email || undefined, perfil: perfil || undefined });
    lista.onMudarPagina(1);
  }

  const cadastro = {
    acao, ocupado, erro, aviso,
    novo: () => abrir({ tipo: 'criar' }),
    cancelar: () => abrir(null),
    pedirExclusao: (id: string, nome: string) => abrir({ tipo: 'excluir', id, nome }),
    editar: (id: string) => executar(async () => abrir({ tipo: 'editar', item: await usuarioService.buscarPorId(id) })),
    salvar: (dados: SalvarUsuario) => {
      if (acao?.tipo !== 'criar' && acao?.tipo !== 'editar') return;
      return executar(async () => {
        if (acao.tipo === 'editar') await usuarioService.atualizar(acao.item.id, dados);
        else await usuarioService.criar(dados);
        abrir(null);
        setAviso(acao.tipo === 'editar' ? 'Alterações salvas.' : 'Usuário cadastrado.');
        lista.onTentarNovamente();
      });
    },
    excluir: () => {
      if (acao?.tipo !== 'excluir') return;
      return executar(async () => {
        await usuarioService.excluir(acao.id);
        abrir(null);
        setAviso('Usuário excluído.');
        lista.onTentarNovamente();
      });
    },
  };

  return {
    lista: { ...lista, linhas: lista.linhas.map((u) => paraLinhaUsuario(u, lojas)) },
    cadastro, lojas, filtrar,
  };
}
