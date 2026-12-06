import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CatalogoGrid } from '@/components/catalogo/CatalogoGrid';
import { useCatalogo } from '@/hooks/useCatalogo';

export function CatalogoPage() {
  const catalogo = useCatalogo();
  const itens = catalogo.itens;

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-semibold">Catálogo</h1>
      {catalogo.erroLojas && (
        <div role="alert" className="flex items-center gap-2 text-sm text-destructive">
          {catalogo.erroLojas} <Button variant="outline" onClick={catalogo.recarregarLojas}>Recarregar lojas</Button>
        </div>
      )}
      <label className="grid max-w-sm gap-1 text-sm">
        Loja
        <select className="h-8 rounded-lg border bg-background px-2" value={catalogo.lojaId ?? ''}
          disabled={catalogo.carregandoLojas} onChange={(e) => catalogo.escolherLoja(Number(e.target.value))}>
          <option value="">{catalogo.carregandoLojas ? 'Carregando lojas...' : 'Escolha uma loja'}</option>
          {catalogo.lojas.map((loja) => (
            <option key={loja.id} value={loja.id}>{loja.nomeLoja}</option>
          ))}
        </select>
      </label>
      {catalogo.lojaId ? (
        <>
          <form className="flex flex-wrap items-end gap-3"
            onSubmit={(e) => { e.preventDefault(); catalogo.filtrar(new FormData(e.currentTarget)); }}
            onReset={() => catalogo.filtrar()}>
            <label className="grid gap-1 text-sm">Nome <Input name="nome" type="search" maxLength={120} placeholder="Ex.: Arroz" /></label>
            <label className="grid gap-1 text-sm">Categoria <Input name="categoria" type="search" maxLength={80} placeholder="Ex.: Bebidas" /></label>
            <label className="flex h-8 items-center gap-2 text-sm"><input name="disponiveis" type="checkbox" /> Só disponíveis</label>
            <Button type="submit">Buscar</Button>
            <Button type="reset" variant="outline">Limpar</Button>
          </form>
          <CatalogoGrid itens={itens.linhas} pagina={itens.pagina} limite={itens.limite} total={itens.total}
            carregando={itens.carregando} erro={itens.erro} onMudarPagina={itens.onMudarPagina}
            onTentarNovamente={itens.onTentarNovamente} />
        </>
      ) : (
        <p className="text-sm text-muted-foreground">Escolha uma loja para ver os itens.</p>
      )}
    </div>
  );
}
