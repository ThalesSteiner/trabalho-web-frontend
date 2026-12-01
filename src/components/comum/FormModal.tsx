import { useEffect, useId, useRef } from 'react';
import { FormBuilder, type FormBuilderProps } from './FormBuilder';

interface FormModalProps extends FormBuilderProps {
  titulo: string;
  registro: number | 'novo';
  onCancelar: () => void;
}

export function FormModal({ titulo, registro, ...form }: FormModalProps) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const tituloId = useId();

  useEffect(() => {
    const elemento = dialogo.current;
    elemento?.showModal();
    return () => elemento?.close();
  }, []);

  return (
    <dialog ref={dialogo} aria-labelledby={tituloId}
      onCancel={(e) => { e.preventDefault(); if (!form.enviando) form.onCancelar(); }}
      className="m-auto max-h-[85vh] w-[min(92vw,32rem)] space-y-4 overflow-y-auto rounded-xl border bg-background p-6 text-foreground shadow-lg backdrop:bg-black/40">
      <h2 id={tituloId} className="text-lg font-semibold">{titulo}</h2>
      <FormBuilder key={registro} {...form} />
    </dialog>
  );
}
