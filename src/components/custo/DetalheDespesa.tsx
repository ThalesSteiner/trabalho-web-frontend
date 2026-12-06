import { Button } from '@/components/ui/button';
import { paraLinhaCusto } from '@/data/custo/custo.mapper';
import type { Custo, OpcaoCusto } from '@/data/custo/custo.types';

interface Props {
  despesa: Custo;
  lojas: OpcaoCusto[];
  categorias: OpcaoCusto[];
  onVerCategoria: (id: number) => void;
}

export function DetalheDespesa({ despesa, lojas, categorias, onVerCategoria }: Props) {
  const linha = paraLinhaCusto(despesa, lojas, categorias);
  return (
    <div className="space-y-4">
      <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 text-sm">
        <dt>Despesa</dt><dd>#{linha.id}</dd>
        <dt>Valor</dt><dd className="font-semibold">{linha.valor}</dd>
        <dt>Data</dt><dd>{linha.data}</dd>
        <dt>Loja</dt><dd>{linha.loja}</dd>
        <dt>Categoria</dt><dd>{linha.categoria}</dd>
        <dt>Descrição</dt><dd className="whitespace-pre-wrap break-words">{linha.descricao}</dd>
      </dl>
      <Button variant="outline" onClick={() => onVerCategoria(despesa.categoriaCustoId)}>Ver categoria</Button>
    </div>
  );
}
