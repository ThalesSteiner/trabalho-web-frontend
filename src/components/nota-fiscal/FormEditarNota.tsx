import type { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { EditarNota, NotaFiscal } from '@/data/nota-fiscal/nota-fiscal.types';

interface FormEditarNotaProps {
  nota: NotaFiscal;
  enviando: boolean;
  erro: string | null;
  onSalvar: (dados: EditarNota) => void;
  onCancelar: () => void;
}

export function FormEditarNota({ nota, enviando, erro, onSalvar, onCancelar }: FormEditarNotaProps) {
  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const campos = new FormData(evento.currentTarget);
    const numero = String(campos.get('numero') ?? '').trim();
    const chave = String(campos.get('chaveAcesso') ?? '').trim();
    onSalvar({
      numero: numero || undefined,
      chaveAcesso: chave || undefined,
      cancelada: campos.get('cancelada') === 'on',
    });
  }

  return (
    <form onSubmit={enviar} aria-label="Editar nota fiscal" className="max-w-3xl space-y-4 rounded-xl border p-4">
      <h2 className="font-semibold">Editar nota fiscal</h2>
      <div className="grid gap-3 text-sm sm:grid-cols-2">
        <label className="grid gap-1">Número
          <Input name="numero" inputMode="numeric" pattern="\d*" maxLength={20} defaultValue={nota.numero ?? ''} />
        </label>
        <label className="grid gap-1">Chave de acesso
          <Input name="chaveAcesso" inputMode="numeric" pattern="\d{44}" maxLength={44} defaultValue={nota.chaveAcesso ?? ''} />
        </label>
        <label className="flex items-center gap-2">
          <input name="cancelada" type="checkbox" defaultChecked={nota.cancelada} /> Nota cancelada
        </label>
      </div>
      {erro && <p role="alert" className="text-sm text-destructive">{erro}</p>}
      <div className="flex gap-2">
        <Button type="submit" disabled={enviando}>Salvar</Button>
        <Button type="button" variant="outline" onClick={onCancelar} disabled={enviando}>Cancelar</Button>
      </div>
    </form>
  );
}
