import { Link, useParams } from 'react-router';
import { TabelaPrecos } from '@/components/preco/TabelaPrecos';
import { useHistoricoPrecos } from '@/hooks/usePrecos';
import { useOpcoesLojas } from '@/hooks/useOpcoesLojas';

function HistoricoDoItem({ id }: { id: number }) {
  const { lista, buscar } = useHistoricoPrecos(id);
  const lojas = useOpcoesLojas();
  const item = lista.dados?.item;
  return (
    <div className="space-y-5">
      <Link to="/precos" className="text-sm underline">Voltar para preços</Link>
      <h1 className="text-2xl font-semibold">Histórico de preços: {item?.nome ?? 'Item #' + id}</h1>
      <TabelaPrecos historico itens={item ? [item] : []} lojas={lojas} tabela={lista.tabela}
        onBuscar={buscar} onLimpar={() => lista.filtrar({})} />
    </div>
  );
}

export function HistoricoPrecosPage() {
  const { itemId } = useParams();
  const id = Number(itemId);
  if (!Number.isSafeInteger(id) || id < 1) return <p role="alert">Identificador de item inválido. <Link to="/precos" className="underline">Voltar para preços</Link></p>;
  return <HistoricoDoItem key={id} id={id} />;
}
