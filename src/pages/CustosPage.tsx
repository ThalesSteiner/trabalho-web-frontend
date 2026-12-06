import { useState } from 'react';
import { ConsultasCusto, type ConsultaCusto } from './ConsultasCusto';
import { Button } from '@/components/ui/button';
import { AcoesLinha } from '@/components/comum/AcoesLinha';
import { ConfirmDialog } from '@/components/comum/ConfirmDialog';
import { DataTable } from '@/components/comum/DataTable';
import { FormCusto } from '@/components/custo/FormCusto';
import { ResumoCard } from '@/components/custo/ResumoCard';
import { FilterBar } from '@/components/filtros/FilterBar';
import { useCustos } from '@/hooks/useCustos';

export function CustosPage() {
  const [consulta, setConsulta] = useState<ConsultaCusto | null>(null);
  const { lista, grupos, resumo, opcoes, cadastro, filtros, lojas, categorias, filtrarPeriodo, filtrarCategoria } = useCustos();
  const { acao, ocupado, erro } = cadastro;
  const bloqueado = ocupado || acao !== null;
  const podeCadastrar = !opcoes.carregando && !opcoes.erro && categorias.length > 0;

  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-semibold">Custos</h1>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" disabled={bloqueado} onClick={() => setConsulta({ tipo: 'comparacao' })}>Comparar períodos</Button>
          <Button variant="outline" disabled={bloqueado} onClick={() => setConsulta({ tipo: 'relatorio' })}>Relatório por categoria</Button>
          <Button onClick={cadastro.novo} disabled={bloqueado || !podeCadastrar}>Nova despesa</Button>
        </div>
      </header>
      {opcoes.carregando && <p role="status" className="text-sm">Carregando lojas e categorias...</p>}
      {opcoes.erro && <div role="alert" className="flex items-center gap-2 text-sm text-destructive">
        {opcoes.erro} <Button variant="outline" onClick={opcoes.recarregar}>Recarregar lojas e categorias</Button>
      </div>}
      {opcoes.dados && !categorias.length && <p className="text-sm">Cadastre uma categoria de custo para criar a primeira despesa.</p>}
      {cadastro.aviso && <p role="status" className="text-sm">{cadastro.aviso}</p>}
      {!acao && erro && <p role="alert" className="text-sm text-destructive">{erro}</p>}
      {(acao?.tipo === 'criar' || acao?.tipo === 'editar') && (
        <FormCusto inicial={acao.tipo === 'editar' ? acao.item : undefined} lojas={lojas} categorias={categorias}
          enviando={ocupado} erro={erro} onSalvar={cadastro.salvar} onCancelar={cadastro.cancelar} />
      )}
      <fieldset className="space-y-2">
        <legend className="font-medium">Loja e período</legend>
        <FilterBar lojas={lojas} valores={filtros} onAplicar={filtrarPeriodo} />
      </fieldset>
      <DataTable {...lista} titulo="Lista de despesas" chave={(c) => c.id}
        busca={{ onBuscar: filtrarCategoria, onLimpar: () => filtrarCategoria(), campos:
          <div className="grid gap-1 text-sm">
            <label htmlFor="busca-categoria-custo">Categoria</label>
            <select id="busca-categoria-custo" name="categoriaCustoId" className="h-8 rounded-lg border bg-background px-2">
              <option value="">Todas as categorias</option>
              {categorias.map((c) => <option key={c.id} value={c.id}>{c.nome}</option>)}
            </select>
          </div> }}
        colunas={[
          { titulo: 'Data', valor: (c) => c.data }, { titulo: 'Loja', valor: (c) => c.loja },
          { titulo: 'Categoria', valor: (c) => c.categoria }, { titulo: 'Descrição', valor: (c) => c.descricao },
          { titulo: 'Valor', valor: (c) => c.valor },
          { titulo: 'Ações', valor: (c) => <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="outline" disabled={bloqueado} onClick={() => setConsulta({ tipo: 'despesa', id: c.id })}>Ver detalhes</Button>
            <AcoesLinha desabilitado={bloqueado || !podeCadastrar} onEditar={() => cadastro.editar(c.id)}
              onExcluir={() => cadastro.pedirExclusao(c.id, 'despesa #' + c.id + ' de ' + c.valor)} />
          </div> },
        ]} />
      <ResumoCard resumo={resumo.dados} carregando={resumo.carregando} erro={resumo.erro} onRecarregar={resumo.recarregar} grupos={grupos} />
      {consulta && <ConsultasCusto consulta={consulta} lojas={lojas} categorias={categorias} filtros={filtros}
        onVerCategoria={(id) => setConsulta({ tipo: 'categoria', id })} onFechar={() => setConsulta(null)} />}
      {acao?.tipo === 'excluir' && (
        <ConfirmDialog titulo="Excluir despesa" mensagem={'Deseja excluir a ' + acao.nome + '?'}
          erro={erro} enviando={ocupado} onConfirmar={cadastro.excluir} onCancelar={cadastro.cancelar} />
      )}
    </div>
  );
}
