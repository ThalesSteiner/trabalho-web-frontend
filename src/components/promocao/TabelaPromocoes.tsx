import { useId } from 'react';
import { DataTable, type PaginaTabela } from '@/components/comum/DataTable';
import { FiltroId } from '@/components/comercial/FiltroId';
import { Button } from '@/components/ui/button';
import { nomeItem, type Referencia } from '@/data/comercial/referencias';
import { descreverPromocao } from '@/data/promocao/promocao.mapper';
import type { OpcaoTipo, Promocao, TipoPromocao } from '@/data/promocao/promocao.types';

interface Props {
  tabela: PaginaTabela<Promocao>;
  itens: Referencia[];
  tipos: OpcaoTipo[];
  onBuscar: (campos: FormData) => void;
  onLimpar: () => void;
  tipoInicial?: TipoPromocao;
  onDetalhes?: (id: number) => void;
  onEditar: (promo: Promocao) => void;
  onExcluir: (promo: Promocao) => void;
  podeEditar: boolean;
}

export function TabelaPromocoes({ tabela, itens, tipos, tipoInicial, onBuscar, onLimpar, onDetalhes, onEditar, onExcluir, podeEditar }: Props) {
  const idTipo = useId();
  const filtros = <>
    <FiltroId nome="itemId" rotulo="Item (ID)" opcoes={itens} />
    <div className="grid gap-1 text-sm font-medium">
      <label htmlFor={idTipo}>Tipo de promoção</label>
      <select id={idTipo} name="tipoPromocaoId" defaultValue={tipoInicial ?? ''} className="rounded-md border border-input bg-background px-2 py-1.5">
        <option value="">Todos</option>
        {tipos.map((t) => <option key={t.id} value={t.id}>{t.nome}</option>)}
      </select>
    </div>
  </>;
  return (
    <DataTable {...tabela} titulo="Lista de promoções" chave={(p) => p.id} busca={{ campos: filtros, onBuscar, onLimpar }}
      colunas={[
        { titulo: 'Nome', valor: (p) => p.nome },
        { titulo: 'Item', valor: (p) => nomeItem(p.itemId, itens) },
        { titulo: 'Tipo', valor: (p) => tipos.find((t) => t.id === p.tipoPromocaoId)?.nome ?? p.tipoPromocaoId },
        { titulo: 'Oferta', valor: descreverPromocao },
        { titulo: 'Ações', valor: (p) => <div className="flex flex-wrap gap-2">
          {onDetalhes && <Button size="sm" variant="outline" onClick={() => onDetalhes(p.id)}>Ver detalhes</Button>}
          <Button size="sm" variant="outline" disabled={!podeEditar} onClick={() => onEditar(p)}>Editar</Button>
          <Button size="sm" variant="outline" onClick={() => onExcluir(p)}>Excluir</Button>
        </div> },
      ]} />
  );
}