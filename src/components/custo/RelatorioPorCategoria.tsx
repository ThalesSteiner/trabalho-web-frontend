import { DataTable, type PaginaTabela } from '@/components/comum/DataTable';
import { FilterBar } from '@/components/filtros/FilterBar';
import { Button } from '@/components/ui/button';
import type { FiltrosCusto, OpcaoCusto, ResumoCusto, ResumoPorCategoria } from '@/data/custo/custo.types';
import { participacaoNoTotal } from '@/data/custo/relatorios.mapper';
import { formatarMoeda } from '@/data/dashboard/dashboard.mapper';

type Periodo = Omit<FiltrosCusto, 'categoriaCustoId'>;

interface Props {
  lojas: OpcaoCusto[];
  filtros: Periodo;
  aplicar: (filtros: Periodo) => void;
  grupos: PaginaTabela<ResumoPorCategoria>;
  resumo: { dados: ResumoCusto | null; erro: string | null; carregando: boolean; recarregar: () => void };
}

export function RelatorioPorCategoria({ lojas, filtros, aplicar, grupos, resumo }: Props) {
  return (
    <div className="space-y-4">
      <FilterBar prefixoId="relatorio-categorias" lojas={lojas} valores={filtros} onAplicar={aplicar} />
      {resumo.carregando && <p role="status">Calculando o total do período...</p>}
      {resumo.erro && <div role="alert" className="space-x-2 text-sm text-destructive">
        {resumo.erro} <Button variant="outline" onClick={resumo.recarregar}>Recalcular total</Button>
      </div>}
      {resumo.dados && <p>Total do período: <strong>{formatarMoeda(resumo.dados.totalGasto)}</strong></p>}
      <DataTable {...grupos} titulo="Participação das categorias" chave={(grupo) => grupo.categoriaCustoId}
        colunas={[
          { titulo: 'Categoria', valor: (grupo) => grupo.categoria },
          { titulo: 'Despesas', valor: (grupo) => grupo.quantidadeDespesas },
          { titulo: 'Total gasto', valor: (grupo) => formatarMoeda(grupo.totalGasto) },
          { titulo: 'Participação', valor: (grupo) => resumo.dados ? participacaoNoTotal(grupo.totalGasto, resumo.dados.totalGasto) : '—' },
        ]} />
    </div>
  );
}
