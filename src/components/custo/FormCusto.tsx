import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { paraSalvarCusto } from '@/data/custo/custo.mapper';
import type { Custo, OpcaoCusto, SalvarCusto } from '@/data/custo/custo.types';

interface FormCustoProps {
  inicial?: Custo;
  lojas: OpcaoCusto[];
  categorias: OpcaoCusto[];
  enviando: boolean;
  erro: string | null;
  onSalvar: (dados: SalvarCusto) => void;
  onCancelar: () => void;
}

export function FormCusto({ inicial, lojas, categorias, enviando, erro, onSalvar, onCancelar }: FormCustoProps) {
  const campoSelect = 'h-8 rounded-lg border bg-background px-2';

  return (
    <form aria-label="Cadastro de despesa" className="max-w-3xl space-y-4 rounded-xl border p-4"
      onSubmit={(e) => { e.preventDefault(); onSalvar(paraSalvarCusto(new FormData(e.currentTarget))); }}>
      <h2 className="font-semibold">{inicial ? 'Editar despesa' : 'Nova despesa'}</h2>
      <div className="grid gap-3 text-sm sm:grid-cols-2">
        <label className="grid gap-1">Data da despesa
          <Input name="dataCusto" type="date" required min="0001-01-01" max="9999-12-31" defaultValue={inicial?.dataCusto.slice(0, 10)} />
        </label>
        <label className="grid gap-1">Valor (R$)
          <Input name="valor" type="number" required min="0.01" max="9999999999.99" step="0.01" defaultValue={inicial?.valor} />
        </label>
        <div className="grid gap-1">
          <label htmlFor="despesa-loja">Loja da despesa</label>
          <select id="despesa-loja" name="lojaId" required className={campoSelect} defaultValue={inicial?.lojaId ?? ''}>
            <option value="">Selecione a loja ou a matriz</option>
            {lojas.map((l) => <option key={l.id} value={l.id}>{l.nome}</option>)}
          </select>
        </div>
        <div className="grid gap-1">
          <label htmlFor="despesa-categoria">Categoria da despesa</label>
          <select id="despesa-categoria" name="categoriaCustoId" required className={campoSelect} defaultValue={inicial?.categoriaCustoId ?? ''}>
            <option value="">Selecione a categoria</option>
            {categorias.map((c) => <option key={c.id} value={c.id}>{c.nome}</option>)}
          </select>
        </div>
        <label className="grid gap-1 sm:col-span-2">Descrição (opcional)
          <Input name="descricao" maxLength={200} defaultValue={inicial?.descricao ?? ''} />
        </label>
      </div>
      {erro && <p role="alert" className="text-sm text-destructive">{erro}</p>}
      <div className="flex gap-2">
        <Button type="submit" disabled={enviando}>{enviando ? 'Salvando...' : 'Salvar'}</Button>
        <Button type="button" variant="outline" disabled={enviando} onClick={onCancelar}>Cancelar</Button>
      </div>
    </form>
  );
}
