import { useState } from 'react';
import { paraLinhaVenda } from '@/data/venda/venda.mapper';
import type { FiltrosVenda } from '@/data/venda/venda.types';
import { vendaService } from '@/services/venda/venda.service';
import { useListaPaginada } from './useListaPaginada';
import { useOpcoesLojas } from './useOpcoesLojas';

export function useVendas() {
  const [filtros, setFiltros] = useState<FiltrosVenda>({});
  const lista = useListaPaginada(vendaService.listar, filtros);
  const lojas = useOpcoesLojas();

  function filtrar(campos?: FormData) {
    const lojaId = Number(campos?.get('lojaId') ?? 0);
    const de = String(campos?.get('de') ?? '');
    const ate = String(campos?.get('ate') ?? '');
    setFiltros({ lojaId: lojaId || undefined, de: de || undefined, ate: ate || undefined });
    lista.onMudarPagina(1);
  }

  return {
    lista: { ...lista, linhas: lista.linhas.map(paraLinhaVenda) },
    lojas, filtrar,
  };
}
