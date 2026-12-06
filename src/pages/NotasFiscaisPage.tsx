import type { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ConfirmDialog } from '@/components/comum/ConfirmDialog';
import { DataTable } from '@/components/comum/DataTable';
import { SeletorData } from '@/components/comum/SeletorData';
import { StatusBadge } from '@/components/comum/StatusBadge';
import { FormEditarNota } from '@/components/nota-fiscal/FormEditarNota';
import { NotaDetalheCard } from '@/components/nota-fiscal/NotaDetalheCard';
import { useAuth } from '@/hooks/useAuth';
import { useNotasFiscais } from '@/hooks/useNotasFiscais';

export function NotasFiscaisPage() {
  const { usuario } = useAuth();
  const n = useNotasFiscais();
  const admin = usuario?.perfil === 'ADMIN';

  function enviarChave(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const campos = new FormData(evento.currentTarget);
    n.buscarPorChave(String(campos.get('chave') ?? ''));
  }

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-semibold">Notas fiscais</h1>
      <form onSubmit={enviarChave} className="flex flex-wrap items-end gap-2">
        <label className="grid gap-1 text-sm">Buscar pela chave de acesso
          <Input name="chave" maxLength={44} placeholder="44 números" className="w-96" />
        </label>
        <Button type="submit" disabled={n.enviando}>Buscar</Button>
      </form>
      {n.aviso && <p role="status" className="text-sm">{n.aviso}</p>}
      {!n.editando && !n.excluir && n.erro && <p role="alert" className="text-sm text-destructive">{n.erro}</p>}
      {n.editando && (
        <FormEditarNota nota={n.editando} enviando={n.enviando} erro={n.erro} onSalvar={n.salvar} onCancelar={n.fechar} />
      )}
      {n.detalhe && <NotaDetalheCard nota={n.detalhe} onFechar={n.fechar} />}
      <DataTable {...n.lista} titulo="Lista de notas fiscais" chave={(linha) => linha.uuid}
        busca={{ onBuscar: n.filtrar, onLimpar: () => n.filtrar(), campos: <>
          <label className="grid gap-1 text-sm">Número <Input name="numero" type="search" inputMode="numeric" placeholder="Ex.: 3396" /></label>
          <label className="grid gap-1 text-sm">Loja
            <select name="lojaId" className="h-8 rounded-lg border bg-background px-2">
              <option value="">Todas</option>
              {n.lojas.map((l) => <option key={l.id} value={l.id}>{l.nome}</option>)}
            </select>
          </label>
          <div className="grid gap-1 text-sm">De <SeletorData nome="de" /></div>
          <div className="grid gap-1 text-sm">Até <SeletorData nome="ate" /></div>
        </> }}
        colunas={[
          { titulo: 'Número', valor: (linha) => linha.numero },
          { titulo: 'Chave de acesso', valor: (linha) => <span className="break-all">{linha.chave}</span> },
          { titulo: 'Emitida em', valor: (linha) => linha.data },
          { titulo: 'Status', valor: (linha) => <StatusBadge tipo="nota" status={linha.status} /> },
          { titulo: 'Ações', valor: (linha) => (
            <div className="flex gap-1">
              <Button variant="outline" size="sm" disabled={n.enviando} onClick={() => n.ver(linha.uuid)}>Ver</Button>
              {admin && (
                <Button variant="outline" size="sm" disabled={n.enviando} onClick={() => n.abrirEdicao(linha.uuid)}>Editar</Button>
              )}
              {admin && (
                <Button variant="outline" size="sm" disabled={n.enviando} onClick={() => n.pedirExclusao(linha.uuid, linha.numero)}>Excluir</Button>
              )}
            </div>
          ) },
        ]} />
      {n.excluir && (
        <ConfirmDialog titulo="Excluir nota fiscal" mensagem={'Deseja excluir a nota ' + n.excluir.numero + '?'}
          erro={n.erro} enviando={n.enviando} onConfirmar={n.confirmarExclusao} onCancelar={n.fechar} />
      )}
    </div>
  );
}
