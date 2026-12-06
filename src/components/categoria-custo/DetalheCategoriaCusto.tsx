import type { CategoriaCusto } from '@/data/categoria-custo/categoria-custo.types';
import type { Custo, ResumoCusto } from '@/data/custo/custo.types';
import { formatarDia, formatarMoeda } from '@/data/dashboard/dashboard.mapper';

interface Props {
  categoria: CategoriaCusto;
  resumo: ResumoCusto;
  despesas: Custo[];
}

export function DetalheCategoriaCusto({ categoria, resumo, despesas }: Props) {
  return (
    <div className="space-y-4">
      <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 text-sm">
        <dt>Categoria</dt><dd>{categoria.nome} (#{categoria.id})</dd>
        <dt>Total gasto</dt><dd className="font-semibold">{formatarMoeda(resumo.totalGasto)}</dd>
        <dt>Despesas registradas</dt><dd>{resumo.quantidadeDespesas}</dd>
      </dl>
      <h3 className="font-medium">Últimas cinco despesas</h3>
      {despesas.length === 0 ? <p role="status">Nenhuma despesa nesta categoria.</p> : (
        <ul className="divide-y text-sm">
          {despesas.map((custo) => (
            <li key={custo.id} className="flex flex-wrap justify-between gap-2 py-2">
              <span>{formatarDia(custo.dataCusto.slice(0, 10))} · {custo.descricao || 'Despesa #' + custo.id}</span>
              <span>{formatarMoeda(custo.valor)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
