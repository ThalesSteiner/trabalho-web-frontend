import { Button } from '@/components/ui/button';

interface AcoesLinhaProps {
  desabilitado: boolean;
  onEditar: () => void;
  onExcluir: () => void;
}

export function AcoesLinha({ desabilitado, onEditar, onExcluir }: AcoesLinhaProps) {
  return (
    <div className="flex gap-2">
      <Button variant="outline" size="sm" disabled={desabilitado} onClick={onEditar}>Editar</Button>
      <Button variant="destructive" size="sm" disabled={desabilitado} onClick={onExcluir}>Excluir</Button>
    </div>
  );
}
