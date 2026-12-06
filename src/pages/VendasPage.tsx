import { SeletorData } from '@/components/comum/SeletorData';
import { Button } from '@/components/ui/button';
import { DataTable } from '@/components/comum/DataTable';
import { VendaDetalheCard } from '@/components/venda/VendaDetalheCard';
import { useDetalheVenda } from '@/hooks/useDetalheVenda';
import { useVendas } from '@/hooks/useVendas';

export function VendasPage() {
  const { lista, lojas, filtrar } = useVendas();
  const detalhe = useDetalheVenda();

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-semibold">Vendas</h1>
      {detalhe.erro && <p role="alert" className="text-sm text-destructive">{detalhe.erro}</p>}
      {detalhe.venda && <VendaDetalheCard venda={detalhe.venda} onFechar={detalhe.fechar} />}
      <DataTable {...lista} titulo="Lista de vendas" chave={(v) => v.id}
        busca={{ onBuscar: filtrar, onLimpar: () => filtrar(), campos: <>
          <label className="grid gap-1 text-sm">Loja
            <select name="lojaId" className="h-8 rounded-lg border bg-background px-2">
              <option value="">Todas</option>
              {lojas.map((l) => <option key={l.id} value={l.id}>{l.nome}</option>)}
            </select>
          </label>
          <div className="grid gap-1 text-sm">De <SeletorData nome="de" /></div>
          <div className="grid gap-1 text-sm">Até <SeletorData nome="ate" /></div>
        </> }}
        colunas={[
          { titulo: 'Data', valor: (v) => v.data },
          { titulo: 'Loja', valor: (v) => v.loja },
          { titulo: 'Item', valor: (v) => v.item },
          { titulo: 'Qtd.', valor: (v) => v.quantidade },
          { titulo: 'Valor', valor: (v) => v.valor },
          { titulo: 'Cliente', valor: (v) => v.cliente },
          { titulo: 'Pagamento', valor: (v) => v.forma },
          { titulo: 'Nota', valor: (v) => v.nota },
          { titulo: 'Ações', valor: (v) => (
            <Button variant="outline" size="sm" disabled={detalhe.carregando} onClick={() => detalhe.abrir(v.id)}>
              Ver
            </Button>
          ) },
        ]} />
    </div>
  );
}
