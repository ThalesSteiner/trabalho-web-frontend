import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {paraSalvarFornecedor} from '@/data/fornecedor/fornecedor.mapper';
import type {Fornecedor, SalvarFornecedor} from '@/data/fornecedor/fornecedor.types';

interface FornecedorFormProps{
  inicial?: Fornecedor;
  enviando: boolean;
  erro: string | null;
  onSalvar: (dados: SalvarFornecedor) => void;
  onCancelar: () => void;
}

export function FornecedorForm({ inicial, enviando, erro, onSalvar, onCancelar }: FornecedorFormProps){
  return (
    <form aria-label="Cadastro de fornecedor" className="max-w-3xl space-y-4 rounded-xl border p-4"
      onSubmit={(e) => { e.preventDefault(); onSalvar(paraSalvarFornecedor(new FormData(e.currentTarget))); }}>
      <h2 className="font-semibold">{inicial ? 'Editar fornecedor' : 'Novo fornecedor'}</h2>
      <div className="grid gap-3 text-sm sm:grid-cols-2">
        <label className="grid gap-1 sm:col-span-2">Razão social
          <Input name="razaoSocial" required maxLength={120} defaultValue={inicial?.razaoSocial} />
        </label>
        <label className="grid gap-1">CNPJ (14 números)
          <Input name="cnpj" required inputMode="numeric" maxLength={18} defaultValue={inicial?.cnpj} />
        </label>
        <label className="grid gap-1">Categorias (separe por vírgula)
          <Input name="categorias" required maxLength={200} placeholder="Ex.: Limpeza, Alimentos"
            defaultValue={inicial?.categorias.join(', ')} />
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
