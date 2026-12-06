import { FormModal } from '@/components/comum/FormModal';
import type { Item, SalvarItem } from '@/data/item/item.types';

interface FormItemProps {
  inicial?: Item;
  enviando: boolean;
  erro: string | null;
  onSalvar: (dados: SalvarItem) => void;
  onCancelar: () => void;
}

export function FormItem({ inicial, enviando, erro, onSalvar, onCancelar }: FormItemProps) {
  return (
    <FormModal
      titulo={inicial ? 'Editar item' : 'Novo item'}
      registro={inicial?.id ?? 'novo'}
      campos={[
        { nome: 'nome', rotulo: 'Nome do item', tipo: 'text', obrigatorio: true, maxLength: 120 },
        { nome: 'categoria', rotulo: 'Categoria', tipo: 'text', maxLength: 80, dica: 'Opcional. Ex.: Bebidas' },
      ]}
      iniciais={{ nome: inicial?.nome ?? '', categoria: inicial?.categoria ?? '' }}
      enviando={enviando}
      erro={erro}
      onSalvar={({ nome, categoria }) => onSalvar({ nome: nome.trim(), categoria: categoria.trim() || undefined })}
      onCancelar={onCancelar}
    />
  );
}
