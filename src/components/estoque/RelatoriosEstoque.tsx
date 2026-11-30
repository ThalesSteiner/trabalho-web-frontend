import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FilterBar, type OpcaoLoja } from '@/components/filtros/FilterBar';
import { TabelaRanking } from '@/components/dashboard/TabelaRanking';
import { formatarMoeda, formatarNumero } from '@/data/dashboard/dashboard.mapper';
import type { ListaPaginada } from '@/data/comum/paginacao.types';
import type { CoberturaEstoque, FiltrosRelatorioEstoque, ValorEstoqueLoja } from '@/data/estoque/estoque.types';
interface RelatoriosEstoqueProps {
  lojas: OpcaoLoja[];
  filtros: FiltrosRelatorioEstoque;
  aplicarFiltros: (filtros: FiltrosRelatorioEstoque) => void;
  valor: ListaPaginada<ValorEstoqueLoja> | null;
  cobertura: ListaPaginada<CoberturaEstoque> | null;
  mudarPaginaValor: (pagina: number) => void;
  mudarPaginaCobertura: (pagina: number) => void;
  carregando: boolean;
  erro: string | null;
}
export function RelatoriosEstoque({
  lojas,
  filtros,
  aplicarFiltros,
  valor,
  cobertura,
  mudarPaginaValor,
  mudarPaginaCobertura,
  carregando,
  erro,
}: RelatoriosEstoqueProps) {
  const semEstoque = valor?.total === 0;
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold">Relatórios de estoque</h1>
      <FilterBar
        lojas={lojas}
        valores={{ lojaId: filtros.lojaId }}
        onAplicar={(novos) => aplicarFiltros({ lojaId: novos.lojaId })}
        desabilitado={carregando}
        comPeriodo={false}
      />
      {carregando && <p className="text-sm text-muted-foreground">Carregando...</p>}
      {erro && <p className="text-sm text-destructive">{erro}</p>}
      {!carregando && !erro && semEstoque && (
        <p className="text-sm text-muted-foreground">Nenhum item em estoque para os filtros escolhidos.</p>
      )}
      {!erro && valor && cobertura && !semEstoque && (
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Valor do estoque por loja</CardTitle>
            </CardHeader>
            <CardContent>
              <TabelaRanking
                colunas={[
                  { titulo: 'Loja', valor: (linha) => linha.loja },
                  { titulo: 'Unidades', valor: (linha) => formatarNumero(linha.quantidade) },
                  { titulo: 'Valor', valor: (linha) => formatarMoeda(linha.valor) },
                ]}
                linhas={valor.data}
                chave={(linha) => linha.lojaId}
                pagina={valor.page}
                limite={valor.limit}
                total={valor.total}
                onMudarPagina={mudarPaginaValor}
                desabilitado={carregando}
              />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Cobertura (estoque que acaba primeiro)</CardTitle>
            </CardHeader>
            <CardContent>
              <TabelaRanking
                colunas={[
                  { titulo: 'Loja', valor: (linha) => linha.loja },
                  { titulo: 'Item', valor: (linha) => linha.item },
                  { titulo: 'Estoque', valor: (linha) => formatarNumero(linha.estoque) },
                  { titulo: 'Venda/dia', valor: (linha) => formatarNumero(linha.mediaDiaria) },
                  {
                    titulo: 'Dura',
                    valor: (linha) =>
                      linha.diasCobertura === null ? 'Sem vendas' : `${formatarNumero(linha.diasCobertura)} dias`,
                  },
                ]}
                linhas={cobertura.data}
                chave={(linha) => `${linha.lojaId}-${linha.itemId}`}
                pagina={cobertura.page}
                limite={cobertura.limit}
                total={cobertura.total}
                onMudarPagina={mudarPaginaCobertura}
                desabilitado={carregando}
              />
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}