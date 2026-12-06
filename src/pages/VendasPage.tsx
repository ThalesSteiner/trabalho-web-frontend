import { Input } from '@/components/ui/input';
import { DataTable } from '@/components/comum/DataTable';
import { useVendas } from '@/hooks/useVendas';

export function VendasPage() {
  const { lista, lojas, filtrar } = useVendas();

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-semibold">Vendas</h1>
      <DataTable {...lista} titulo="Lista de vendas" chave={(v) => v.id}
        busca={{ onBuscar: filtrar, onLimpar: () => filtrar(), campos: <>
          <label className="grid gap-1 text-sm">Loja
            <select name="lojaId" className="h-8 rounded-lg border bg-background px-2">
              <option value="">Todas</option>
              {lojas.map((l) => <option key={l.id} value={l.id}>{l.nome}</option>)}
            </select>
          </label>
          <label className="grid gap-1 text-sm">De <Input name="de" type="date" /></label>
          <label className="grid gap-1 text-sm">Até <Input name="ate" type="date" /></label>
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
        ]} />
    </div>
  );
}
