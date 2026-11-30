import { useCallback, useState } from 'react';
import type { ListaPaginada, Paginacao } from '@/data/comum/paginacao.types';
import { useConsulta } from './useConsulta';

export function useListaPaginada<F extends object, T>(
  listar: (params: F & Paginacao) => Promise<ListaPaginada<T>>,
  filtros: F,
  limite = 10,
) {
  const [pagina, setPagina] = useState(1);
  const buscar = useCallback(() => listar({ ...filtros, page: pagina, limit: limite }), [listar, filtros, pagina, limite]);
  const ajustarPagina = useCallback((dados: ListaPaginada<T>) => {
    const ultima = Math.max(1, Math.ceil(dados.total / limite));
    if (dados.page > ultima) setPagina(ultima);
  }, [limite]);
  const { dados, carregando, erro, recarregar } = useConsulta(buscar, ajustarPagina);

  return {
    linhas: dados?.data ?? [], total: dados?.total ?? 0, pagina, limite,
    carregando, erro, onMudarPagina: setPagina, onTentarNovamente: recarregar,
  };
}
