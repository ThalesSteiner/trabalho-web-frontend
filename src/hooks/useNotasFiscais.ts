import { useState } from 'react';
import { paraLinhaNota } from '@/data/nota-fiscal/nota-fiscal.mapper';
import type { EditarNota, FiltrosNota, NotaDetalhe } from '@/data/nota-fiscal/nota-fiscal.types';
import { mensagemDeErro } from '@/lib/api/erro';
import { notaFiscalService } from '@/services/nota-fiscal/nota-fiscal.service';
import { useListaPaginada } from './useListaPaginada';
import { useOpcoesLojas } from './useOpcoesLojas';

export function useNotasFiscais() {
  const [filtros, setFiltros] = useState<FiltrosNota>({});
  const lista = useListaPaginada(notaFiscalService.listar, filtros);
  const lojas = useOpcoesLojas();

  const [detalhe, setDetalhe] = useState<NotaDetalhe | null>(null);
  const [editando, setEditando] = useState<NotaDetalhe | null>(null);
  const [excluir, setExcluir] = useState<{ uuid: string; numero: string } | null>(null);

  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [aviso, setAviso] = useState('');

  function filtrar(campos?: FormData) {
    const numero = String(campos?.get('numero') ?? '').trim();
    const lojaId = Number(campos?.get('lojaId') ?? 0);
    const de = String(campos?.get('de') ?? '');
    const ate = String(campos?.get('ate') ?? '');
    setFiltros({ numero: numero || undefined, lojaId: lojaId || undefined, de: de || undefined, ate: ate || undefined });
    lista.onMudarPagina(1);
  }

  function fecharTudo() {
    setDetalhe(null);
    setEditando(null);
    setExcluir(null);
    setErro(null);
  }

  async function executar(operacao: () => Promise<void>) {
    setEnviando(true);
    setErro(null);
    setAviso('');
    try {
      await operacao();
    } catch (falha) {
      setErro(mensagemDeErro(falha));
    } finally {
      setEnviando(false);
    }
  }

  function concluir(mensagem: string) {
    fecharTudo();
    setAviso(mensagem);
    lista.onTentarNovamente();
  }

  function buscarPorChave(chave: string) {
    fecharTudo();
    if (!chave.trim()) return;
    return executar(async () => setDetalhe(await notaFiscalService.buscarPorChave(chave.trim())));
  }

  function ver(uuid: string) {
    fecharTudo();
    return executar(async () => setDetalhe(await notaFiscalService.buscarPorUuid(uuid)));
  }

  function abrirEdicao(uuid: string) {
    fecharTudo();
    return executar(async () => setEditando(await notaFiscalService.buscarPorUuid(uuid)));
  }

  function salvar(dados: EditarNota) {
    if (!editando) return;
    return executar(async () => {
      await notaFiscalService.atualizar(editando.uuid, dados);
      concluir('Nota fiscal alterada.');
    });
  }

  function pedirExclusao(uuid: string, numero: string) {
    fecharTudo();
    setAviso('');
    setExcluir({ uuid, numero });
  }

  function confirmarExclusao() {
    if (!excluir) return;
    return executar(async () => {
      await notaFiscalService.excluir(excluir.uuid);
      concluir('Nota fiscal excluída.');
    });
  }

  return {
    lista: { ...lista, linhas: lista.linhas.map(paraLinhaNota) },
    lojas, filtrar,
    detalhe, editando, excluir, enviando, erro, aviso,
    buscarPorChave, ver, abrirEdicao, salvar, pedirExclusao, confirmarExclusao, fechar: fecharTudo,
  };
}
