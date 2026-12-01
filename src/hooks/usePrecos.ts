import { useCallback } from 'react';
import type { Paginacao } from '@/data/comum/paginacao.types';
import { numeroFiltro } from '@/data/comercial/referencias';
import { paraCriarPreco, paraEditarPreco } from '@/data/preco/preco.mapper';
import type { FiltrosHistorico, FiltrosPreco, HistoricoPreco, Preco } from '@/data/preco/preco.types';
import { precoService } from '@/services/preco/preco.service';
import { useEdicaoComercial } from './useEdicaoComercial';
import { usePaginaComercial } from './usePaginaComercial';

export function usePrecos() {
  const lista = usePaginaComercial<Preco, FiltrosPreco>(precoService.listar, {});
  const edicao = useEdicaoComercial<Preco>(lista.recarregar);
  const { acao } = edicao;
  const buscar = (f: FormData) => lista.filtrar({
    itemId: numeroFiltro(f, 'itemId'), lojaId: numeroFiltro(f, 'lojaId'), valor: numeroFiltro(f, 'valor'),
  });
  function salvar(campos: Record<string, string>) {
    if (!acao || acao.tipo === 'excluir') return;
    return edicao.executar(async () => {
      if (acao.tipo === 'novo') return precoService.criar(paraCriarPreco(campos));
      const alteracoes = paraEditarPreco(campos, acao.registro);
      if (Object.keys(alteracoes).length) await precoService.atualizar(acao.registro.id, alteracoes);
    });
  }
  function excluir() {
    if (acao?.tipo === 'excluir') return edicao.executar(() => precoService.excluir(acao.registro.id));
  }
  return { lista, edicao, buscar, salvar, excluir };
}

export function useHistoricoPrecos(itemId: number) {
  const consultar = useCallback((params: Paginacao & FiltrosHistorico) => precoService.historico(itemId, params), [itemId]);
  const lista = usePaginaComercial<Preco, FiltrosHistorico, HistoricoPreco>(consultar, {});
  const buscar = (f: FormData) => lista.filtrar({ lojaId: numeroFiltro(f, 'lojaId'), valor: numeroFiltro(f, 'valor') });
  return { lista, buscar };
}