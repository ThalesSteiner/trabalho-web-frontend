import { exemploDeCompra } from '@/data/comercial/consultas';
import { nomeItem, type Referencia } from '@/data/comercial/referencias';
import { formatarMoeda } from '@/data/dashboard/dashboard.mapper';
import { descreverPromocao } from '@/data/promocao/promocao.mapper';
import type { OpcaoTipo, Promocao } from '@/data/promocao/promocao.types';

interface Props { promocao: Promocao; itens: Referencia[]; tipos: OpcaoTipo[] }

export function DetalhePromocao({ promocao, itens, tipos }: Props) {
  const exemplo = exemploDeCompra(promocao);
  const tipo = tipos.find((opcao) => opcao.id === promocao.tipoPromocaoId);
  return (
    <div className="space-y-4">
      <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 text-sm">
        <dt>Promoção</dt><dd>{promocao.nome}</dd>
        <dt>Item</dt><dd>{nomeItem(promocao.itemId, itens)}</dd>
        <dt>Tipo</dt><dd>{tipo?.nome ?? promocao.tipoPromocaoId}</dd>
        <dt>Oferta</dt><dd>{descreverPromocao(promocao)}</dd>
      </dl>
      <section aria-label="Exemplo de compra" className="space-y-1 rounded-lg border p-3 text-sm">
        <h3 className="font-medium">Exemplo de compra</h3>
        <p>Preço unitário de exemplo: {formatarMoeda(exemplo.unitario)}</p>
        <p>Quantidade: {exemplo.quantidade}</p>
        <p>Sem a oferta: {formatarMoeda(exemplo.semOferta)}</p>
        <p className="font-semibold">Com a oferta: {formatarMoeda(exemplo.comOferta)}</p>
      </section>
    </div>
  );
}
