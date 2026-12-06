import { PriceTag } from '@/components/comum/PriceTag';
import type { CardItem } from '@/data/catalogo/catalogo.mapper';

interface ItemCardProps {
  item: CardItem;
}

export function ItemCard({ item }: ItemCardProps) {
  return (
    <article className="flex flex-col gap-2 rounded-xl border p-4">
      <span className="text-xs text-muted-foreground">{item.categoria}</span>
      <h3 className="font-medium">{item.nome}</h3>
      {item.promocao && (
        <span className="w-fit rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800">{item.promocao}</span>
      )}
      <div className="mt-auto flex items-end justify-between gap-2">
        <PriceTag valor={item.preco} valorOriginal={item.precoOriginal} />
        {item.esgotado ? (
          <span className="text-xs font-medium text-destructive">Esgotado</span>
        ) : (
          <span className="text-xs text-muted-foreground">{item.estoque} em estoque</span>
        )}
      </div>
    </article>
  );
}
