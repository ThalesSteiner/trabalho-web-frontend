import type { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { ItemCatalogo, LojaCatalogo } from '@/data/catalogo/catalogo.types';
import type { FormaPagamento, NovoPagamento } from '@/data/pagamento/pagamento.types';

interface FormPagamentoProps {
  lojas: LojaCatalogo[];
  itens: ItemCatalogo[];
  formas: FormaPagamento[];
  enviando: boolean;
  erro: string | null;
  onEscolherLoja: (lojaId: number) => void;
  onPagar: (dados: NovoPagamento) => void;
  onCancelar: () => void;
}

export function FormPagamento({ lojas, itens, formas, enviando, erro, onEscolherLoja, onPagar, onCancelar }: FormPagamentoProps) {
  const campoSelect = 'h-8 rounded-lg border bg-background px-2';

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const campos = new FormData(evento.currentTarget);
    onPagar({
      lojaId: Number(campos.get('lojaId')),
      formaPagamentoId: Number(campos.get('formaPagamentoId')),
      itens: [{ itemId: Number(campos.get('itemId')), quantidade: Number(campos.get('quantidade')) }],
    });
  }

  return (
    <form onSubmit={enviar} aria-label="Novo pagamento" className="max-w-3xl space-y-4 rounded-xl border p-4">
      <h2 className="font-semibold">Novo pagamento</h2>
      <div className="grid gap-3 text-sm sm:grid-cols-2">
        <label className="grid gap-1">Loja
          <select name="lojaId" required className={campoSelect} defaultValue=""
            onChange={(e) => onEscolherLoja(Number(e.target.value))}>
            <option value="">Escolha a loja</option>
            {lojas.map((l) => <option key={l.id} value={l.id}>{l.nomeLoja}</option>)}
          </select>
        </label>
        <label className="grid gap-1">Forma de pagamento
          <select name="formaPagamentoId" required className={campoSelect} defaultValue="">
            <option value="">Escolha a forma</option>
            {formas.map((f) => <option key={f.id} value={f.id}>{f.nome}</option>)}
          </select>
        </label>
        <label className="grid gap-1">Item
          <select name="itemId" required className={campoSelect} defaultValue="">
            <option value="">Escolha o item</option>
            {itens.map((i) => (
              <option key={i.id} value={i.id}>{i.nome} - R$ {Number(i.preco).toFixed(2).replace('.', ',')}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-1">Quantidade
          <Input name="quantidade" type="number" required min={1} max={50} defaultValue={1} />
        </label>
      </div>
      {erro && <p role="alert" className="text-sm text-destructive">{erro}</p>}
      <div className="flex gap-2">
        <Button type="submit" disabled={enviando}>{enviando ? 'Pagando...' : 'Pagar'}</Button>
        <Button type="button" variant="outline" onClick={onCancelar} disabled={enviando}>Cancelar</Button>
      </div>
    </form>
  );
}
