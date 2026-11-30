import { Button } from '@/components/ui/button';
export interface ColunaRanking<T> {
  titulo: string;
  valor: (linha: T) => string;
}
interface TabelaRankingProps<T> {
  colunas: ColunaRanking<T>[];
  linhas: T[];
  chave: (linha: T) =>  string | number;
  pagina: number;
  limite: number;
  total: number;
  onMudarPagina: (pagina: number) => void;
  desabilitado?: boolean;
}
export function TabelaRanking<T>({
  colunas,
  linhas,
  chave,
  pagina,
  limite,
  total,
  onMudarPagina,
  desabilitado,
}: TabelaRankingProps<T>) {
  const totalPaginas = Math.max(Math.ceil(total / limite), 1);
  return (
    <div className="flex flex-col gap-3">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b text-left text-muted-foreground">
            <th className="py-2 font-normal">#</th>
            {colunas.map((coluna) => (
              <th key={coluna.titulo} className="py-2 font-normal">
                {coluna.titulo}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {linhas.map((linha, indice) => (
            <tr key={chave(linha)} className="border-b last:border-0">
              <td className="py-2 text-muted-foreground">{(pagina - 1) * limite + indice + 1}</td>
              {colunas.map((coluna) => (
                <td key={coluna.titulo} className="py-2">
                  {coluna.valor(linha)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>
          Página {pagina} de {totalPaginas}
        </span>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => onMudarPagina(pagina - 1)} disabled={desabilitado || pagina <= 1}>
            Anterior
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onMudarPagina(pagina + 1)}
            disabled={desabilitado || pagina >= totalPaginas}
          >
            Próxima
          </Button>
        </div>
      </div>
    </div>
  );
}