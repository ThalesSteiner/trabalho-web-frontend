import type { VendasPorDia } from '@/data/dashboard/dashboard.types';
import { formatarDia, formatarMoeda } from '@/data/dashboard/dashboard.mapper';
interface GraficoVendasPorDiaProps {
  dias: VendasPorDia[];
}
export function GraficoVendasPorDia({ dias }: GraficoVendasPorDiaProps) {
  const maior = Math.max(...dias.map((dia) => dia.faturamento), 1);
  return (
    <div className="flex h-48 items-end gap-1">
      {dias.map((dia) => (
        <div
          key={dia.dia}
          title={`${formatarDia(dia.dia)}: ${formatarMoeda(dia.faturamento)} em ${dia.quantidadePedidos} pedidos`}
          className="flex-1 rounded-t bg-primary/80 hover:bg-primary"
          style={{ height: `${(dia.faturamento / maior) * 100}%` }}
        />
      ))}
    </div>
  );
}