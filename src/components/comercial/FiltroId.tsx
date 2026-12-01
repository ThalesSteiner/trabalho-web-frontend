import { useId } from 'react';
import type { Referencia } from '@/data/comercial/referencias';

interface Props {
  nome: string;
  rotulo: string;
  opcoes: Referencia[];
  aceitaGeral?: boolean;
}

export function FiltroId({ nome, rotulo, opcoes, aceitaGeral }: Props) {
  const id = useId();
  return (
    <div className="grid gap-1 text-sm font-medium">
      <label htmlFor={id}>{rotulo}</label>
      <input id={id} name={nome} type="text" inputMode="text" list={id + '-opcoes'}
        pattern={aceitaGeral ? '(-1|[1-9][0-9]*)' : '[1-9][0-9]*'} placeholder="Todos"
        title={aceitaGeral ? 'ID da loja ou -1 para o preÃ§o geral' : 'ID positivo do item'}
        className="rounded-md border border-input bg-background px-2 py-1.5" />
      <datalist id={id + '-opcoes'}>{opcoes.map((o) => <option key={o.id} value={o.id}>{o.nome}</option>)}</datalist>
    </div>
  );
}