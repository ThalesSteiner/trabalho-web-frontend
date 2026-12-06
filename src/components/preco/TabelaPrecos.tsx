import { Link } from 'react-router';
import { DataTable, type PaginaTabela } from '@/components/comum/DataTable';
import { PriceTag } from '@/components/comum/PriceTag';
import { FiltroId } from '@/components/comercial/FiltroId';
import { Button } from '@/components/ui/button';
import { lojaGeral, nomeItem, nomeLoja, type Referencia } from '@/data/comercial/referencias';
import { exibirVigencia } from '@/data/preco/preco.mapper';
import type { Preco } from '@/data/preco/preco.types';

interface Props {
  tabela: PaginaTabela<Preco>;
  itens: Referencia[];
  lojas: Referencia[];
  historico?: boolean;
  onBuscar: (campos: FormData) => void;
  onLimpar: () => void;
  onDetalhes?: (id: number) => void;
  onEditar?: (preco: Preco) => void;
  onExcluir?: (preco: Preco) => void;
}

export function TabelaPrecos({ tabela, itens, lojas, historico, onBuscar, onLimpar, onDetalhes, onEditar, onExcluir }: Props) {
  const filtros = <>
    {!historico && <FiltroId nome="itemId" rotulo="Item (ID)" opcoes={itens} />}
    <FiltroId nome="lojaId" rotulo="Loja (ID)" opcoes={[lojaGeral, ...lojas.filter((l) => l.id > 0)]} aceitaGeral />
    <label className="grid gap-1 text-sm font-medium">Preço (R$)
      <input name="valor" type="number" min="0.01" max="99999999.99" step="0.01" placeholder="Qualquer valor"
        className="rounded-md border border-input bg-background px-2 py-1.5" />
    </label>
  </>;
  return (
    <DataTable {...tabela} titulo={historico ? 'Histórico do item' : 'Lista de preços'} chave={(p) => p.id}
      busca={{ campos: filtros, onBuscar, onLimpar }}
      colunas={[
        { titulo: 'Item', valor: (p) => nomeItem(p.itemId, itens) },
        { titulo: 'Loja', valor: (p) => nomeLoja(p.lojaId, lojas) },
        { titulo: 'Preço', valor: (p) => <PriceTag valor={Number(p.valor)} /> },
        { titulo: 'Início', valor: (p) => exibirVigencia(p.inicioVigencia) },
        { titulo: 'Fim', valor: (p) => exibirVigencia(p.fimVigencia) },
        ...(historico ? [] : [{ titulo: 'Ações', valor: (p: Preco) => (
          <div className="flex flex-wrap items-center gap-2">
            {onDetalhes && <Button variant="outline" size="sm" onClick={() => onDetalhes(p.id)}>Ver detalhes</Button>}
            <Link className="underline" to={'/precos/item/' + p.itemId + '/historico'}>Histórico</Link>
            {onEditar && <Button variant="outline" size="sm" onClick={() => onEditar(p)}>Editar</Button>}
            {onExcluir && <Button variant="outline" size="sm" onClick={() => onExcluir(p)}>Excluir</Button>}
          </div>
        ) }]),
      ]} />
  );
}