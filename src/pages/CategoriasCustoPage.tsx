import { useState } from 'react';
import { ConsultasCusto } from './ConsultasCusto';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { AcoesLinha } from '@/components/comum/AcoesLinha';
import { ConfirmDialog } from '@/components/comum/ConfirmDialog';
import { DataTable } from '@/components/comum/DataTable';
import { FormCategoriaCusto } from '@/components/categoria-custo/FormCategoriaCusto';
import { useCategoriasCusto } from '@/hooks/useCategoriasCusto';

export function CategoriasCustoPage() {
  const [categoriaAberta, setCategoriaAberta] = useState<number | null>(null);
  const { lista, cadastro, filtrar } = useCategoriasCusto();
  const { acao, ocupado, erro } = cadastro;
  const bloqueado = ocupado || acao !== null;

  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-semibold">Categorias de custo</h1>
        <Button onClick={cadastro.novo} disabled={bloqueado}>Nova categoria</Button>
      </header>
      {cadastro.aviso && <p role="status" className="text-sm">{cadastro.aviso}</p>}
      {!acao && erro && <p role="alert" className="text-sm text-destructive">{erro}</p>}
      {(acao?.tipo === 'criar' || acao?.tipo === 'editar') && (
        <FormCategoriaCusto inicial={acao.tipo === 'editar' ? acao.item : undefined} enviando={ocupado}
          erro={erro} onSalvar={cadastro.salvar} onCancelar={cadastro.cancelar} />
      )}
      <DataTable {...lista} titulo="Lista de categorias" chave={(c) => c.id}
        busca={{ onBuscar: filtrar, onLimpar: () => filtrar(), campos: <>
          <label className="grid gap-1 text-sm">Nome <Input name="nome" type="search" maxLength={60} placeholder="Ex.: Energia" /></label>
          <label className="grid w-28 gap-1 text-sm">ID <Input name="id" type="number" min="1" max={Number.MAX_SAFE_INTEGER} step="1" /></label>
        </> }}
        colunas={[
          { titulo: 'ID', valor: (c) => c.id },
          { titulo: 'Nome', valor: (c) => c.nome },
          { titulo: 'Ações', valor: (c) => <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" disabled={bloqueado} onClick={() => setCategoriaAberta(c.id)}>Ver detalhes</Button>
            <AcoesLinha desabilitado={bloqueado} onEditar={() => cadastro.editar(c.id)}
              onExcluir={() => cadastro.pedirExclusao(c.id, c.nome)} />
          </div> },
        ]} />
      {categoriaAberta !== null && <ConsultasCusto consulta={{ tipo: 'categoria', id: categoriaAberta }}
        onVerCategoria={setCategoriaAberta} onFechar={() => setCategoriaAberta(null)} />}
      {acao?.tipo === 'excluir' && (
        <ConfirmDialog titulo="Excluir categoria" mensagem={'Deseja excluir a categoria “' + acao.nome + '”?'}
          erro={erro} enviando={ocupado} onConfirmar={cadastro.excluir} onCancelar={cadastro.cancelar} />
      )}
    </div>
  );
}
