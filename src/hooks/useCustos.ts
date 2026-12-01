import { useCallback, useState } from 'react';
import { paraLinhaCusto } from '@/data/custo/custo.mapper';
import type { Custo, FiltrosCusto, SalvarCusto } from '@/data/custo/custo.types';
import { custoService } from '@/services/custo/custo.service';
import { useCadastro } from './useCadastro';
import { useConsulta } from './useConsulta';
import { useListaPaginada } from './useListaPaginada';
import { useOpcoesCusto } from './useOpcoesCusto';

export function useCustos() {
  const [filtros, setFiltros] = useState<FiltrosCusto>({});
  const lista = useListaPaginada(custoService.listar, filtros);
  const grupos = useListaPaginada(custoService.resumoPorCategoria, filtros, 5);
  const buscarResumo = useCallback(() => custoService.resumo(filtros), [filtros]);
  const resumo = useConsulta(buscarResumo);
  const opcoes = useOpcoesCusto();
  const lojas = opcoes.dados?.lojas ?? [];
  const categorias = opcoes.dados?.categorias ?? [];

  const cadastro = useCadastro<Custo, SalvarCusto>(custoService, () => {
    lista.onTentarNovamente();
    grupos.onTentarNovamente();
    resumo.recarregar();
  });

  function aplicar(novos: FiltrosCusto) {
    setFiltros(novos);
    lista.onMudarPagina(1);
    grupos.onMudarPagina(1);
  }

  function filtrarCategoria(campos?: FormData) {
    const id = campos?.get('categoriaCustoId');
    aplicar({ ...filtros, categoriaCustoId: id ? Number(id) : undefined });
  }

  return {
    lista: { ...lista, linhas: lista.linhas.map((c) => paraLinhaCusto(c, lojas, categorias)) },
    grupos, resumo, opcoes, cadastro, filtros, lojas, categorias, filtrarCategoria,
    filtrarPeriodo: (periodo: Omit<FiltrosCusto, 'categoriaCustoId'>) =>
      aplicar({ ...periodo, categoriaCustoId: filtros.categoriaCustoId }),
  };
}
