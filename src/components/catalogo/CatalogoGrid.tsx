import { Button } from '@/components/ui/button';
import { NavegacaoPagina } from '@/components/comum/NavegacaoPagina';
import type { CardItem } from '@/data/catalogo/catalogo.mapper';
import { ItemCard } from './ItemCard';

interface CatalogoGridProps {
  itens: CardItem[];
  pagina: number;
  limite: number;
  total: number;
  carregando: boolean;
  erro: string | null;
  onMudarPagina: (pagina: number) => void;
  onTentarNovamente: () => void;
}

export function CatalogoGrid({ itens, pagina, limite, total, carregando, erro, onMudarPagina, onTentarNovamente }: CatalogoGridProps) {
  if (carregando) return <p role="status" className="text-sm text-muted-foreground">Carregando itens...</p>;
  if (erro) {
    return (
      <div role="alert" className="flex items-center gap-2 text-sm text-destructive">
        {erro} <Button variant="outline" onClick={onTentarNovamente}>Tentar novamente</Button>
      </div>
    );
  }
  if (itens.length === 0) return <p className="text-sm text-muted-foreground">Nenhum item encontrado nesta loja.</p>;

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {itens.map((item) => <ItemCard key={item.id} item={item} />)}
      </div>
      <NavegacaoPagina pagina={pagina} totalPaginas={Math.ceil(total / limite)} onMudar={onMudarPagina} />
    </div>
  );
}
