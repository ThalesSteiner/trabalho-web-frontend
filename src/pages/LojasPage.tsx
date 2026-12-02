import { GerenciarLojas } from '@/components/loja/GerenciarLojas';
import { useLojas } from '@/hooks/useLojas';
export function LojasPage() {
  const lojas = useLojas();
  return <GerenciarLojas {...lojas} />;
}