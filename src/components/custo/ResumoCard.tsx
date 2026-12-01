import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DataTable, type PaginaTabela } from '@/components/comum/DataTable';
import type { ResumoCusto, ResumoPorCategoria } from '@/data/custo/custo.types';
import { formatarMoeda } from '@/data/dashboard/dashboard.mapper';

interface ResumoCardProps {
  resumo: ResumoCusto | null;
  carregando: boolean;
  erro: string | null;
  onRecarregar: () => void;
  grupos: PaginaTabela<ResumoPorCategoria>;
}

export function ResumoCard({ resumo, carregando, erro, onRecarregar, grupos }: ResumoCardProps) {
  return (
    <Card>
      <CardHeader><CardTitle><h2>Resumo dos custos</h2></CardTitle></CardHeader>
      <CardContent className="space-y-4">
        {carregando ? <p role="status">Calculando o total...</p> : erro ? (
          <div role="alert" className="flex items-center gap-2 text-destructive">
            {erro} <Button variant="outline" size="sm" onClick={onRecarregar}>Tentar novamente</Button>
          </div>
        ) : resumo && (
          <dl className="flex flex-wrap gap-x-12 gap-y-3">
            <div><dt className="text-muted-foreground">Total gasto</dt><dd className="text-2xl font-semibold">{formatarMoeda(resumo.totalGasto)}</dd></div>
            <div><dt className="text-muted-foreground">Despesas</dt><dd className="text-2xl font-semibold">{resumo.quantidadeDespesas}</dd></div>
          </dl>
        )}
        <h3 className="font-medium">Gastos por categoria</h3>
        <DataTable {...grupos} titulo="Gastos por categoria" chave={(g) => g.categoriaCustoId}
          colunas={[
            { titulo: 'Categoria', valor: (g) => g.categoria },
            { titulo: 'Despesas', valor: (g) => g.quantidadeDespesas },
            { titulo: 'Total gasto', valor: (g) => formatarMoeda(g.totalGasto) },
          ]} />
      </CardContent>
    </Card>
  );
}
