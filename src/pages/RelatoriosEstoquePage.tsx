import { RelatoriosEstoque } from '@/components/estoque/RelatoriosEstoque';
import { useOpcoesLojas } from '@/hooks/useOpcoesLojas';
import { useRelatoriosEstoque } from '@/hooks/useRelatoriosEstoque';
export function RelatoriosEstoquePage() {
  const relatorios = useRelatoriosEstoque();
  const lojas = useOpcoesLojas();
  return <RelatoriosEstoque lojas={lojas} {...relatorios} />;
}