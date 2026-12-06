import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/comum/StatusBadge';
import { formatarData, formatarValor, statusDaNota } from '@/data/nota-fiscal/nota-fiscal.mapper';
import type { NotaDetalhe } from '@/data/nota-fiscal/nota-fiscal.types';

interface NotaDetalheCardProps {
  nota: NotaDetalhe;
  onFechar: () => void;
}

export function NotaDetalheCard({ nota, onFechar }: NotaDetalheCardProps) {
  return (
    <section className="space-y-3 rounded-xl border p-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-semibold">Nota {nota.numero}</h2>
        <StatusBadge tipo="nota" status={statusDaNota(nota)} />
      </div>
      <p className="text-sm break-all text-muted-foreground">Chave: {nota.chaveAcesso}</p>
      <p className="text-sm">Loja: {nota.loja}</p>
      <p className="text-sm">Pagamento: {nota.formaPagamento}</p>
      <p className="text-sm">Emitida em: {formatarData(nota.emitidaEm)}</p>
      <ul className="space-y-1 text-sm">
        {nota.itens.map((item, indice) => (
          <li key={indice}>
            {item.quantidade}x {item.item} - {formatarValor(item.valorPago)}
          </li>
        ))}
      </ul>
      <p className="font-medium">Total: {formatarValor(nota.total)}</p>
      <Button variant="outline" onClick={onFechar}>Fechar</Button>
    </section>
  );
}
