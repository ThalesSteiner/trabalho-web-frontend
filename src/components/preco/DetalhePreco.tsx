import { Link } from 'react-router';
import { situacaoPreco } from '@/data/comercial/consultas';
import { nomeItem, nomeLoja, type Referencia } from '@/data/comercial/referencias';
import { formatarMoeda } from '@/data/dashboard/dashboard.mapper';
import { exibirVigencia } from '@/data/preco/preco.mapper';
import type { Preco } from '@/data/preco/preco.types';

interface Props { preco: Preco; consultadoEm: number; itens: Referencia[]; lojas: Referencia[] }

export function DetalhePreco({ preco, consultadoEm, itens, lojas }: Props) {
  return (
    <div className="space-y-4">
      <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 text-sm">
        <dt>Item</dt><dd>{nomeItem(preco.itemId, itens)}</dd>
        <dt>Loja</dt><dd>{nomeLoja(preco.lojaId, lojas)}</dd>
        <dt>Preço</dt><dd className="font-semibold">{formatarMoeda(Number(preco.valor))}</dd>
        <dt>Início</dt><dd>{exibirVigencia(preco.inicioVigencia)}</dd>
        <dt>Fim</dt><dd>{exibirVigencia(preco.fimVigencia)}</dd>
        <dt>Situação na consulta</dt><dd>{situacaoPreco(preco, consultadoEm)}</dd>
      </dl>
      <Link className="text-sm underline" to={'/precos/item/' + preco.itemId + '/historico'}>Ver histórico do item</Link>
    </div>
  );
}
