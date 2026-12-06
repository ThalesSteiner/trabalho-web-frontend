import { useCallback, useState } from 'react';
import type { FiltrosCusto } from '@/data/custo/custo.types';
import { mesesIniciais, periodoDoMes } from '@/data/custo/relatorios.mapper';
import { categoriaCustoService } from '@/services/categoria-custo/categoria-custo.service';
import { custoService } from '@/services/custo/custo.service';
import { useConsulta } from './useConsulta';
import { useListaPaginada } from './useListaPaginada';

export function useDetalheDespesa(id: number) {
  return useConsulta(useCallback(() => custoService.buscarPorId(id), [id]));
}

export function useDetalheCategoriaCusto(id: number) {
  const buscar = useCallback(async () => {
    const filtro = { categoriaCustoId: id };
    const [categoria, resumo, ultimas] = await Promise.all([
      categoriaCustoService.buscarPorId(id),
      custoService.resumo(filtro),
      custoService.listar({ ...filtro, page: 1, limit: 5 }),
    ]);
    return { categoria, resumo, despesas: ultimas.data };
  }, [id]);
  return useConsulta(buscar);
}

export function useComparacaoMensal(lojaId?: number) {
  const [meses, comparar] = useState(() => mesesIniciais(lojaId));
  const buscar = useCallback(async () => {
    const consultar = (mes: string) => custoService.resumo({ ...periodoDoMes(mes), lojaId: meses.lojaId });
    const [base, comparado] = await Promise.all([consultar(meses.mesBase), consultar(meses.mesComparado)]);
    return { base, comparado };
  }, [meses]);
  return { meses, comparar, ...useConsulta(buscar) };
}

export type FiltrosRelatorio = Omit<FiltrosCusto, 'categoriaCustoId'>;

export function useRelatorioCategorias(iniciais: FiltrosRelatorio) {
  const [filtros, setFiltros] = useState<FiltrosRelatorio>(() => ({
    lojaId: iniciais.lojaId, de: iniciais.de, ate: iniciais.ate,
  }));
  const grupos = useListaPaginada(custoService.resumoPorCategoria, filtros, 5);
  const resumo = useConsulta(useCallback(() => custoService.resumo(filtros), [filtros]));

  function aplicar(novos: FiltrosRelatorio) {
    setFiltros(novos);
    grupos.onMudarPagina(1);
  }
  return { filtros, grupos, resumo, aplicar };
}
