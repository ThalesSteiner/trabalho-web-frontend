import { Button } from '@/components/ui/button';
import type { VendaDetalhe } from '@/data/venda/venda.types';

interface VendaDetalheCardProps {
  venda: VendaDetalhe;
  onFechar: () => void;
}

export function VendaDetalheCard({ venda, onFechar }: VendaDetalheCardProps) {
  return (
    <section className="space-y-2 rounded-xl border p-4 text-sm">
      <h2 className="font-semibold">Venda {venda.id}</h2>
      <p>Data: {new Date(venda.dataHoraVenda).toLocaleString('pt-BR')}</p>
      <p>Loja: {venda.loja}</p>
      <p>Cliente: {venda.cliente}</p>
      <p>Item: {venda.quantidade}x {venda.item}</p>
      <p>Valor pago: R$ {Number(venda.valorPago).toFixed(2).replace('.', ',')}</p>
      <p>Pagamento: {venda.formaPagamento}</p>
      <p>Nota fiscal: {venda.notaNumero ?? '-'}</p>
      <p className="break-all text-muted-foreground">Pedido: {venda.pedidoId}</p>
      <Button variant="outline" onClick={onFechar}>Fechar</Button>
    </section>
  );
}
