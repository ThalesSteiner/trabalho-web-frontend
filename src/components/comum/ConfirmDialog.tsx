import { useEffect, useId, useRef } from 'react';
import { Button } from '@/components/ui/button';

interface ConfirmDialogProps {
  titulo: string;
  mensagem: string;
  erro?: string | null;
  enviando?: boolean;
  onConfirmar: () => void;
  onCancelar: () => void;
}

export function ConfirmDialog({ titulo, mensagem, erro, enviando, onConfirmar, onCancelar }: ConfirmDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();

  useEffect(() => {
    const dialogo = ref.current;
    dialogo?.showModal();
    return () => dialogo?.close();
  }, []);

  return (
    <dialog ref={ref} aria-labelledby={id} aria-describedby={id + '-texto'}
      className="m-auto w-[min(90vw,26rem)] space-y-4 rounded-xl border bg-background p-5 text-foreground shadow-lg backdrop:bg-black/40"
      onCancel={(e) => { e.preventDefault(); if (!enviando) onCancelar(); }}>
      <h2 id={id} className="text-lg font-semibold">{titulo}</h2>
      <p id={id + '-texto'} className="text-sm">{mensagem}</p>
      {erro && <p role="alert" className="text-sm text-destructive">{erro}</p>}
      <div className="flex justify-end gap-2">
        <Button variant="outline" disabled={enviando} onClick={onCancelar}>Cancelar</Button>
        <Button variant="destructive" disabled={enviando} onClick={onConfirmar}>{enviando ? 'Excluindo...' : 'Excluir'}</Button>
      </div>
    </dialog>
  );
}
