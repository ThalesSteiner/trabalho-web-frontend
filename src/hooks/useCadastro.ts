import { useState } from 'react';
import { mensagemDeErro } from '@/lib/api/erro';

interface Servico<T, D> {
  buscarPorId: (id: number) => Promise<T>;
  criar: (dados: D) => Promise<T>;
  atualizar: (id: number, dados: D) => Promise<T>;
  excluir: (id: number) => Promise<void>;
}

type Acao<T> = { tipo: 'criar' } | { tipo: 'editar'; item: T } | { tipo: 'excluir'; id: number; nome: string };

export function useCadastro<T extends { id: number }, D>(servico: Servico<T, D>, recarregar: () => void) {
  const [acao, setAcao] = useState<Acao<T> | null>(null);
  const [ocupado, setOcupado] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [aviso, setAviso] = useState('');

  function abrir(nova: Acao<T> | null) {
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

  function editar(id: number) {
    return executar(async () => abrir({ tipo: 'editar', item: await servico.buscarPorId(id) }));
  }

  function salvar(dados: D) {
    if (acao?.tipo !== 'criar' && acao?.tipo !== 'editar') return;
    return executar(async () => {
      if (acao.tipo === 'editar') await servico.atualizar(acao.item.id, dados);
      else await servico.criar(dados);
      abrir(null);
      setAviso(acao.tipo === 'editar' ? 'Alterações salvas.' : 'Registro cadastrado.');
      recarregar();
    });
  }

  function excluir() {
    if (acao?.tipo !== 'excluir') return;
    return executar(async () => {
      await servico.excluir(acao.id);
      abrir(null);
      setAviso('Registro excluído.');
      recarregar();
    });
  }

  return {
    acao, ocupado, erro, aviso, editar, salvar, excluir,
    novo: () => abrir({ tipo: 'criar' }),
    pedirExclusao: (id: number, nome: string) => abrir({ tipo: 'excluir', id, nome }),
    cancelar: () => abrir(null),
  };
}
