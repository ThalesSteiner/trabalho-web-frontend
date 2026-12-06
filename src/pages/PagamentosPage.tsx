import { Button } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/comum/ConfirmDialog';
import { DataTable } from '@/components/comum/DataTable';
import { SeletorData } from '@/components/comum/SeletorData';
import { StatusBadge } from '@/components/comum/StatusBadge';
import { useAuth } from '@/hooks/useAuth';
import { usePagamentos } from '@/hooks/usePagamentos';

export function PagamentosPage() {
  const { usuario } = useAuth();
  const { lista, lojas, filtrar, estorno } = usePagamentos();
  const admin = usuario?.perfil === 'ADMIN';

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-semibold">Pagamentos</h1>
      {estorno.aviso && <p role="status" className="text-sm">{estorno.aviso}</p>}
      <DataTable {...lista} titulo="Lista de pagamentos" chave={(p) => p.id}
        busca={{ onBuscar: filtrar, onLimpar: () => filtrar(), campos: <>
          <label className="grid gap-1 text-sm">Status
            <select name="status" className="h-8 rounded-lg border bg-background px-2">
              <option value="">Todos</option>
              <option value="PENDENTE">Pendente</option>
              <option value="APROVADO">Aprovado</option>
              <option value="RECUSADO">Recusado</option>
              <option value="ESTORNADO">Estornado</option>
            </select>
          </label>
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
          { titulo: 'Data', valor: (p) => p.data },
          { titulo: 'Loja', valor: (p) => p.loja },
          { titulo: 'Forma', valor: (p) => p.forma },
          { titulo: 'Valor', valor: (p) => p.valor },
          { titulo: 'Status', valor: (p) => <StatusBadge tipo="pagamento" status={p.status} /> },
          { titulo: 'Motivo', valor: (p) => p.motivo },
          { titulo: 'Ações', valor: (p) => admin && p.status === 'APROVADO' && (
            <Button variant="outline" size="sm" disabled={estorno.ocupado} onClick={() => estorno.pedirEstorno(p.id)}>
              Estornar
            </Button>
          ) },
        ]} />
      {estorno.estornarId && (
        <ConfirmDialog titulo="Estornar pagamento" mensagem="Deseja estornar este pagamento? A venda é desfeita e o estoque volta."
          erro={estorno.erro} enviando={estorno.ocupado} onConfirmar={estorno.estornar} onCancelar={estorno.cancelar} />
      )}
    </div>
  );
}
