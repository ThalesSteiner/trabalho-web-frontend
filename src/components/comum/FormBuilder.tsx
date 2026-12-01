import { useId, useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';

export type ValoresForm = Record<string, string>;
export interface OpcaoForm { valor: number | string; rotulo: string }

export interface CampoForm {
  nome: string;
  rotulo: string;
  tipo: 'text' | 'email' | 'number' | 'date' | 'datetime-local' | 'select' | 'textarea';
  opcoes?: OpcaoForm[];
  obrigatorio?: boolean;
  bloqueado?: boolean;
  min?: number;
  max?: number;
  passo?: number;
  maxLength?: number;
  dica?: string;
  visivel?: (valores: ValoresForm) => boolean;
  validar?: (valor: string, valores: ValoresForm) => string | undefined;
}

export interface FormBuilderProps {
  campos: CampoForm[];
  iniciais?: ValoresForm;
  enviando?: boolean;
  erro?: string | null;
  onSalvar: (valores: ValoresForm) => void;
  onCancelar?: () => void;
}

export function FormBuilder({ campos, iniciais, enviando, erro, onSalvar, onCancelar }: FormBuilderProps) {
  const [valores, setValores] = useState<ValoresForm>(() => ({ ...iniciais }));
  const [erros, setErros] = useState<ValoresForm>({});
  const prefixo = useId();
  const visiveis = campos.filter((c) => !c.visivel || c.visivel(valores));

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (enviando) return;
    const encontrados: ValoresForm = {};
    for (const campo of visiveis) {
      if (campo.bloqueado) continue;
      const el = evento.currentTarget.elements.namedItem(campo.nome) as HTMLInputElement | null;
      const v = (valores[campo.nome] ?? '').trim();
      let mensagem = campo.obrigatorio && !v ? 'Preencha este campo.' : '';
      if (!mensagem && el && !el.validity.valid) mensagem = el.validationMessage;
      if (!mensagem) mensagem = campo.validar?.(v, valores) ?? '';
      if (mensagem) encontrados[campo.nome] = mensagem;
    }
    setErros(encontrados);
    const primeiro = Object.keys(encontrados)[0];
    if (primeiro) (evento.currentTarget.elements.namedItem(primeiro) as HTMLElement | null)?.focus();
    else onSalvar(valores);
  }

  return (
    <form className="space-y-4" onSubmit={enviar} noValidate>
      {visiveis.map((c) => {
        const id = prefixo + '-' + c.nome;
        const props = {
          name: c.nome, id, value: valores[c.nome] ?? '', required: c.obrigatorio,
          disabled: enviando || c.bloqueado, 'aria-invalid': Boolean(erros[c.nome]),
          'aria-describedby': erros[c.nome] ? id + '-erro' : c.dica ? id + '-dica' : undefined,
          className: 'w-full rounded-md border border-input bg-background px-3 py-2 text-sm disabled:opacity-70',
          onChange: (e: { target: { value: string } }) => {
            const valor = e.target.value;
            setValores((antes) => ({ ...antes, [c.nome]: valor }));
            setErros((antes) => ({ ...antes, [c.nome]: '' }));
          },
        };
        return (
          <div key={c.nome} className="space-y-1">
            <label htmlFor={id} className="block text-sm font-medium">{c.rotulo}</label>
            {c.tipo === 'select' ? (
              <select {...props}>
                <option value="">Selecione...</option>
                {c.opcoes?.map((o) => <option key={o.valor} value={o.valor}>{o.rotulo}</option>)}
              </select>
            ) : c.tipo === 'textarea' ? <textarea {...props} maxLength={c.maxLength} /> : (
              <input {...props} type={c.tipo} min={c.min} max={c.max} step={c.passo}
                maxLength={c.maxLength} list={c.opcoes ? id + '-opcoes' : undefined} />
            )}
            {c.opcoes && c.tipo !== 'select' && (
              <datalist id={id + '-opcoes'}>{c.opcoes.map((o) => <option key={o.valor} value={o.valor}>{o.rotulo}</option>)}</datalist>
            )}
            {c.dica && <p id={id + '-dica'} className="text-sm text-muted-foreground">{c.dica}</p>}
            {erros[c.nome] && <p id={id + '-erro'} role="alert" className="text-sm text-destructive">{erros[c.nome]}</p>}
          </div>
        );
      })}
      {erro && <p role="alert" className="text-sm text-destructive">{erro}</p>}
      <div className="flex justify-end gap-2">
        {onCancelar && <Button type="button" variant="outline" disabled={enviando} onClick={onCancelar}>Cancelar</Button>}
        <Button type="submit" disabled={enviando}>{enviando ? 'Salvando...' : 'Salvar'}</Button>
      </div>
    </form>
  );
}
