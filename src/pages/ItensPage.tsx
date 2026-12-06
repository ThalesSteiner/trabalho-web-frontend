import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { AcoesLinha } from '@/components/comum/AcoesLinha';
import { ConfirmDialog } from '@/components/comum/ConfirmDialog';
import { DataTable } from '@/components/comum/DataTable';
import { FormItem } from '@/components/item/FormItem';
import { useItens } from '@/hooks/useItens';

export function ItensPage() {
  const { lista, cadastro, filtrar } = useItens();
  const { acao, ocupado, erro } = cadastro;
  const bloqueado = ocupado || acao !== null;

  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-semibold">Itens</h1>
        <Button onClick={cadastro.novo} disabled={bloqueado}>Novo item</Button>
      </header>
      {cadastro.aviso && <p role="status" className="text-sm">{cadastro.aviso}</p>}
      {!acao && erro && <p role="alert" className="text-sm text-destructive">{erro}</p>}
      {(acao?.tipo === 'criar' || acao?.tipo === 'editar') && (
        <FormItem inicial={acao.tipo === 'editar' ? acao.item : undefined} enviando={ocupado}
          erro={erro} onSalvar={cadastro.salvar} onCancelar={cadastro.cancelar} />
      )}
      <DataTable {...lista} titulo="Lista de itens" chave={(i) => i.id}
        busca={{ onBuscar: filtrar, onLimpar: () => filtrar(), campos: <>
          <label className="grid gap-1 text-sm">Nome <Input name="nome" type="search" maxLength={120} placeholder="Ex.: Arroz" /></label>
          <label className="grid gap-1 text-sm">Categoria <Input name="categoria" type="search" maxLength={80} placeholder="Ex.: Bebidas" /></label>
        </> }}
        colunas={[
          { titulo: 'ID', valor: (i) => i.id },
          { titulo: 'Nome', valor: (i) => i.nome },
          { titulo: 'Categoria', valor: (i) => i.categoria ?? '—' },
          { titulo: 'Ações', valor: (i) => <AcoesLinha desabilitado={bloqueado}
            onEditar={() => cadastro.editar(i.id)} onExcluir={() => cadastro.pedirExclusao(i.id, i.nome)} /> },
        ]} />
      {acao?.tipo === 'excluir' && (
        <ConfirmDialog titulo="Excluir item" mensagem={'Deseja excluir o item “' + acao.nome + '”?'}
          erro={erro} enviando={ocupado} onConfirmar={cadastro.excluir} onCancelar={cadastro.cancelar} />
      )}
    </div>
  );
}
