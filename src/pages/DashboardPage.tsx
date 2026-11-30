import { Dashboard } from '@/components/dashboard/Dashboard';
import { useDashboard } from '@/hooks/useDashboard';
import { useOpcoesLojas } from '@/hooks/useOpcoesLojas';
export function DashboardPage() {
  const dashboard = useDashboard();
  const lojas = useOpcoesLojas();
  return <Dashboard lojas={lojas} {...dashboard} />;
}