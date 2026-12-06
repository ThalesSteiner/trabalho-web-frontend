import { useState } from 'react';
import { paraLinhaNota } from '@/data/nota-fiscal/nota-fiscal.mapper';
import type { FiltrosNota, NotaDetalhe } from '@/data/nota-fiscal/nota-fiscal.types';
import { mensagemDeErro } from '@/lib/api/erro';
import { notaFiscalService } from '@/services/nota-fiscal/nota-fiscal.service';
import { useListaPaginada } from './useListaPaginada';
import { useOpcoesLojas } from './useOpcoesLojas';

export function useNotasFiscais() {
  const [filtros, setFiltros] = useState<FiltrosNota>({});
  const lista = useListaPaginada(notaFiscalService.listar, filtros);
  const lojas = useOpcoesLojas();
  const [detalhe, setDetalhe] = useState<NotaDetalhe | null>(null);
  const [buscando, setBuscando] = useState(false);
  const [erroBusca, setErroBusca] = useState<string | null>(null);

  function filtrar(campos?: FormData) {
    const numero = String(campos?.get('numero') ?? '').trim();
    const lojaId = Number(campos?.get('lojaId') ?? 0);
    const de = String(campos?.get('de') ?? '');
    const ate = String(campos?.get('ate') ?? '');
    setFiltros({ numero: numero || undefined, lojaId: lojaId || undefined, de: de || undefined, ate: ate || undefined });
    lista.onMudarPagina(1);
  }

  async function buscarPorChave(chave: string) {
    setDetalhe(null);
    setErroBusca(null);
    if (!chave.trim()) return;
    setBuscando(true);
    try {
      const nota = await notaFiscalService.buscarPorChave(chave.trim());
      if (nota) setDetalhe(nota);
      else setErroBusca('Nota não encontrada.');
    } catch (falha) {
      setErroBusca(mensagemDeErro(falha));
    } finally {
      setBuscando(false);
    }
  }

  function fecharDetalhe() {
    setDetalhe(null);
    setErroBusca(null);
  }

  return {
    lista: { ...lista, linhas: lista.linhas.map(paraLinhaNota) },
    lojas, filtrar,
    busca: { detalhe, buscando, erroBusca, buscarPorChave, fecharDetalhe },
  };
}
