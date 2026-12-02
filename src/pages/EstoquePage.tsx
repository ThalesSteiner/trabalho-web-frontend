import { GerenciarEstoque } from '@/components/estoque/GerenciarEstoque';
import { useLotesEstoque } from '@/hooks/useLotesEstoque';
import { useOperacoesEstoque } from '@/hooks/useOperacoesEstoque';
import { useOpcoesItens } from '@/hooks/useOpcoesItens';
import { useOpcoesLojas } from '@/hooks/useOpcoesLojas';
export function EstoquePage() {
  const lista = useLotesEstoque();
  const operacoes = useOperacoesEstoque(lista.recarregar);
  const lojas = useOpcoesLojas();
  const itens = useOpcoesItens();
  return <GerenciarEstoque lista={lista} operacoes={operacoes} lojas={lojas} itens={itens} />;
}