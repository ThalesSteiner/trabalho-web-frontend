import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FilterBar, type OpcaoLoja } from '@/components/filtros/FilterBar';
import type {
  FiltrosDashboard,
  ItemMaisVendido,
  ListaPaginada,
  ResumoVendas,
  VendasPorDia,
  VendasPorLoja,
} from '@/data/dashboard/dashboard.types';
import { formatarMoeda, formatarNumero } from '@/data/dashboard/dashboard.mapper';
import { CardIndicador } from './CardIndicador';
import { GraficoVendasPorDia } from './GraficoVendasPorDia';
import { TabelaRanking } from './TabelaRanking';
interface DashboardProps {
  lojas: OpcaoLoja[];
  filtros: FiltrosDashboard;
  aplicarFiltros: (filtros: FiltrosDashboard) => void;
  resumo: ResumoVendas | null;
  maisVendidos: ListaPaginada<ItemMaisVendido> | null;
  vendasPorLoja: ListaPaginada<VendasPorLoja> | null;
  vendasPorDia: ListaPaginada<VendasPorDia> | null;
  mudarPaginaMaisVendidos: (pagina: number) => void;
  mudarPaginaLojas: (pagina: number) => void;
  carregando: boolean;
  erro: string | null;
}
export function Dashboard({
  lojas,
  filtros,
  aplicarFiltros,
  resumo,
  maisVendidos,
  vendasPorLoja,
  vendasPorDia,
  mudarPaginaMaisVendidos,
  mudarPaginaLojas,
  carregando,
  erro,
}: DashboardProps) {
  const semVendas = resumo?.quantidadePedidos === 0;
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold">Dashboard de vendas</h1>
      <FilterBar lojas={lojas} valores={filtros} onAplicar={aplicarFiltros} desabilitado={carregando} />
      {carregando && <p className="text-sm text-muted-foreground">Carregando...</p>}
      {erro && <p className="text-sm text-destructive">{erro}</p>}
      {!carregando && !erro && semVendas && (
        <p className="text-sm text-muted-foreground">Nenhuma venda encontrada para os filtros escolhidos.</p>
      )}
      {!erro && resumo && !semVendas && (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <CardIndicador titulo="Pedidos" valor={formatarNumero(resumo.quantidadePedidos)} />
            <CardIndicador titulo="Faturamento" valor={formatarMoeda(resumo.faturamento)} />
            <CardIndicador titulo="Ticket médio" valor={formatarMoeda(resumo.ticketMedio)} />
          </div>
          {vendasPorDia && (
            <Card>
              <CardHeader>
                <CardTitle>Faturamento por dia</CardTitle>
              </CardHeader>
              <CardContent>
                <GraficoVendasPorDia dias={vendasPorDia.data} />
              </CardContent>
            </Card>
          )}
          <div className="grid gap-4 lg:grid-cols-2">
            {maisVendidos && (
              <Card>
                <CardHeader>
                  <CardTitle>Mais vendidos</CardTitle>
                </CardHeader>
                <CardContent>
                  <TabelaRanking
        colunas={[
        { titulo: 'Item', valor: (linha) => linha.item },
        { titulo: 'Quantidade', valor: (linha) => formatarNumero(linha.quantidade) },
        { titulo: 'Faturamento', valor: (linha) => formatarMoeda(linha.faturamento) },
         ]}
                linhas={maisVendidos.data}
            chave={(linha) => linha.itemId}
             pagina={maisVendidos.page}
            limite={maisVendidos.limit}
            total={maisVendidos.total}
            onMudarPagina={mudarPaginaMaisVendidos}
            desabilitado={carregando}
                  />
                </CardContent>
              </Card>
            )}
            {vendasPorLoja && (
              <Card>
                <CardHeader>
                  <CardTitle>Vendas por loja</CardTitle>
                </CardHeader>
                <CardContent>
                  <TabelaRanking
            colunas={[
            { titulo: 'Loja', valor: (linha) => linha.loja },
            { titulo: 'Pedidos', valor: (linha) => formatarNumero(linha.quantidadePedidos) },
            { titulo: 'Faturamento', valor: (linha) => formatarMoeda(linha.faturamento) },
        ]}
                    linhas={vendasPorLoja.data}
                    chave={(linha) => linha.lojaId}
                    pagina={vendasPorLoja.page}
                    limite={vendasPorLoja.limit}
                    total={vendasPorLoja.total}
                    onMudarPagina={mudarPaginaLojas}
                    desabilitado={carregando}
                  />
                </CardContent>
              </Card>
            )}
 </div>
        </>
      )}
 </div>
  );
}