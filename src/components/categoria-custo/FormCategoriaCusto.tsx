import { FormBuilder } from '@/components/comum/FormBuilder';
import type { CategoriaCusto, SalvarCategoriaCusto } from '@/data/categoria-custo/categoria-custo.types';

interface FormCategoriaCustoProps {
  inicial?: CategoriaCusto;
  enviando: boolean;
  erro: string | null;
  onSalvar: (dados: SalvarCategoriaCusto) => void;
  onCancelar: () => void;
}

export function FormCategoriaCusto({ inicial, enviando, erro, onSalvar, onCancelar }: FormCategoriaCustoProps) {
  return (
    <section aria-label="Cadastro de categoria" className="max-w-xl space-y-3 rounded-xl border p-4">
      <h2 className="font-semibold">{inicial ? 'Editar categoria' : 'Nova categoria'}</h2>
      <FormBuilder
        key={inicial?.id ?? 'nova'}
        campos={[{ nome: 'nome', rotulo: 'Nome da categoria', tipo: 'text', obrigatorio: true, maxLength: 60 }]}
        iniciais={{ nome: inicial?.nome ?? '' }}
        enviando={enviando}
        erro={erro}
        onSalvar={({ nome }) => onSalvar({ nome: nome.trim() })}
        onCancelar={onCancelar}
      />
    </section>
  );
}
