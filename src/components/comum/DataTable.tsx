import type { Key, ReactNode } from 'react';
import { Button } from '@/components/ui/button';

export interface PaginaTabela<T> {
  linhas: T[];
  pagina: number;
  limite: number;
  total: number;
  carregando: boolean;
  erro: string | null;
  onMudarPagina: (pagina: number) => void;
  onTentarNovamente?: () => void;
}

interface DataTableProps<T> extends PaginaTabela<T> {
  titulo: string;
  colunas: { titulo: string; valor: (linha: T) => ReactNode }[];
  chave: (linha: T) => Key;
  busca?: {
    campos: ReactNode;
    onBuscar: (campos: FormData) => void;
    onLimpar: () => void;
  };
}

export function DataTable<T>({
  titulo, colunas, chave, linhas, pagina, limite, total, carregando, erro,
  onMudarPagina, onTentarNovamente, busca,
}: DataTableProps<T>) {
  const paginas = Math.max(1, Math.ceil(total / limite));

  return (
    <section aria-label={titulo} className="min-w-0 space-y-3">
      {busca && (
        <form role="search" aria-label={titulo} className="flex flex-wrap items-end gap-3"
          onSubmit={(e) => { e.preventDefault(); busca.onBuscar(new FormData(e.currentTarget)); }}
          onReset={busca.onLimpar}>
          {busca.campos}
          <Button type="submit">Buscar</Button>
          <Button type="reset" variant="outline">Limpar busca</Button>
        </form>
      )}
      {carregando ? (
        <p role="status" className="p-4 text-sm text-muted-foreground">Carregando registros...</p>
      ) : erro ? (
        <div role="alert" className="flex flex-wrap items-center gap-3 text-sm text-destructive">
          {erro}
          {onTentarNovamente && <Button variant="outline" onClick={onTentarNovamente}>Tentar novamente</Button>}
        </div>
      ) : linhas.length === 0 ? (
        <p role="status" className="rounded-lg border border-dashed p-4 text-sm">Nenhum registro encontrado.</p>
      ) : (
        <>
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">{titulo}</caption>
              <thead className="bg-muted text-muted-foreground">
                <tr>{colunas.map((c) => <th key={c.titulo} scope="col" className="px-3 py-2 font-medium">{c.titulo}</th>)}</tr>
              </thead>
              <tbody>
                {linhas.map((linha) => (
                  <tr key={chave(linha)} className="border-t">
                    {colunas.map((c) => <td key={c.titulo} className="px-3 py-2">{c.valor(linha)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <nav aria-label={'Paginação: ' + titulo} className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <span>Página {pagina} de {paginas} · {total} {total === 1 ? 'registro' : 'registros'}</span>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled={pagina <= 1} onClick={() => onMudarPagina(pagina - 1)}>Anterior</Button>
              <Button variant="outline" size="sm" disabled={pagina >= paginas} onClick={() => onMudarPagina(pagina + 1)}>Próxima</Button>
            </div>
          </nav>
        </>
      )}
    </section>
  );
}
