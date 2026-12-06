import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/comum/StatusBadge';
import { formatarValor } from '@/data/pagamento/pagamento.mapper';
import type { PagamentoDetalhe } from '@/data/pagamento/pagamento.types';

interface PagamentoDetalheCardProps {
  pagamento: PagamentoDetalhe;
  loja: string;
  forma: string;
  onFechar: () => void;
}

export function PagamentoDetalheCard({ pagamento, loja, forma, onFechar }: PagamentoDetalheCardProps) {
  return (
    <section className="space-y-3 rounded-xl border p-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-semibold">Detalhe do pagamento</h2>
        <StatusBadge tipo="pagamento" status={pagamento.status} />
      </div>
      <p className="text-sm">Data: {new Date(pagamento.criadoEm).toLocaleString('pt-BR')}</p>
      <p className="text-sm">Loja: {loja}</p>
      <p className="text-sm">Forma: {forma}</p>
      <p className="text-sm">Transação: {pagamento.codigoTransacao ?? '-'}</p>
      <p className="text-sm">Nota fiscal: {pagamento.notaNumero ?? '-'}</p>
      {pagamento.motivo && <p className="text-sm">Motivo: {pagamento.motivo}</p>}
      <ul className="space-y-1 text-sm">
        {pagamento.itens.map((item, indice) => (
          <li key={indice}>
            Item {item.itemId}: {item.quantidade}x {formatarValor(item.valorUnitario)} = {formatarValor(item.valorPago)}
          </li>
        ))}
      </ul>
      <p className="font-medium">Total: {formatarValor(pagamento.valor)}</p>
      <Button variant="outline" onClick={onFechar}>Fechar</Button>
    </section>
  );
}
