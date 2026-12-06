import type { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { StatusPagamento } from '@/components/comum/StatusBadge';
import type { EditarPagamento, FormaPagamento, PagamentoDetalhe } from '@/data/pagamento/pagamento.types';

interface FormEditarPagamentoProps {
  pagamento: PagamentoDetalhe;
  formas: FormaPagamento[];
  enviando: boolean;
  erro: string | null;
  onSalvar: (dados: EditarPagamento) => void;
  onCancelar: () => void;
}

export function FormEditarPagamento({ pagamento, formas, enviando, erro, onSalvar, onCancelar }: FormEditarPagamentoProps) {
  const campoSelect = 'h-8 rounded-lg border bg-background px-2';

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const campos = new FormData(evento.currentTarget);
    const codigo = String(campos.get('codigoTransacao') ?? '').trim();
    const motivo = String(campos.get('motivo') ?? '').trim();
    onSalvar({
      formaPagamentoId: Number(campos.get('formaPagamentoId')),
      status: String(campos.get('status')) as StatusPagamento,
      codigoTransacao: codigo || undefined,
      motivo: motivo || undefined,
    });
  }

  return (
    <form onSubmit={enviar} aria-label="Editar pagamento" className="max-w-3xl space-y-4 rounded-xl border p-4">
      <h2 className="font-semibold">Editar pagamento</h2>
      <div className="grid gap-3 text-sm sm:grid-cols-2">
        <label className="grid gap-1">Forma de pagamento
          <select name="formaPagamentoId" className={campoSelect} defaultValue={pagamento.formaPagamentoId}>
            {formas.map((f) => <option key={f.id} value={f.id}>{f.nome}</option>)}
          </select>
        </label>
        <label className="grid gap-1">Status
          <select name="status" className={campoSelect} defaultValue={pagamento.status}>
            <option value="PENDENTE">Pendente</option>
            <option value="APROVADO">Aprovado</option>
            <option value="RECUSADO">Recusado</option>
            <option value="ESTORNADO">Estornado</option>
          </select>
        </label>
        <label className="grid gap-1">Código da transação
          <Input name="codigoTransacao" maxLength={60} defaultValue={pagamento.codigoTransacao ?? ''} />
        </label>
        <label className="grid gap-1">Motivo
          <Input name="motivo" maxLength={200} defaultValue={pagamento.motivo ?? ''} />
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
