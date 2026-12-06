import type { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DataTable } from '@/components/comum/DataTable';
import { SeletorData } from '@/components/comum/SeletorData';
import { StatusBadge } from '@/components/comum/StatusBadge';
import { NotaDetalheCard } from '@/components/nota-fiscal/NotaDetalheCard';
import { useNotasFiscais } from '@/hooks/useNotasFiscais';

export function NotasFiscaisPage() {
  const { lista, lojas, filtrar, busca } = useNotasFiscais();

  function enviarChave(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const campos = new FormData(evento.currentTarget);
    busca.buscarPorChave(String(campos.get('chave') ?? ''));
  }

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-semibold">Notas fiscais</h1>
      <form onSubmit={enviarChave} className="flex flex-wrap items-end gap-2">
        <label className="grid gap-1 text-sm">Buscar pela chave de acesso
          <Input name="chave" maxLength={44} placeholder="44 números" className="w-96" />
        </label>
        <Button type="submit" disabled={busca.buscando}>Buscar</Button>
      </form>
      {busca.erroBusca && <p role="alert" className="text-sm text-destructive">{busca.erroBusca}</p>}
      {busca.detalhe && <NotaDetalheCard nota={busca.detalhe} onFechar={busca.fecharDetalhe} />}
      <DataTable {...lista} titulo="Lista de notas fiscais" chave={(n) => n.uuid}
        busca={{ onBuscar: filtrar, onLimpar: () => filtrar(), campos: <>
          <label className="grid gap-1 text-sm">Número <Input name="numero" type="search" inputMode="numeric" placeholder="Ex.: 3396" /></label>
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
          { titulo: 'Número', valor: (n) => n.numero },
          { titulo: 'Chave de acesso', valor: (n) => <span className="break-all">{n.chave}</span> },
          { titulo: 'Emitida em', valor: (n) => n.data },
          { titulo: 'Status', valor: (n) => <StatusBadge tipo="nota" status={n.status} /> },
          { titulo: 'Ações', valor: (n) => n.chave !== '-' && (
            <Button variant="outline" size="sm" disabled={busca.buscando} onClick={() => busca.buscarPorChave(n.chave)}>
              Ver
            </Button>
          ) },
        ]} />
    </div>
  );
}
