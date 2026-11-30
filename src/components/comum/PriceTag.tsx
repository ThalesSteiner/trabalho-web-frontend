import { formatarMoeda } from '@/data/dashboard/dashboard.mapper';

interface PriceTagProps {
  valor: number;
  valorOriginal?: number;
}

export function PriceTag({ valor, valorOriginal }: PriceTagProps) {
  return (
    <span className="inline-flex items-baseline gap-2 tabular-nums">
      {valorOriginal !== undefined && valorOriginal > valor && (
        <del className="text-sm text-muted-foreground">{formatarMoeda(valorOriginal)}</del>
      )}
      <strong>{formatarMoeda(valor)}</strong>
    </span>
  );
}