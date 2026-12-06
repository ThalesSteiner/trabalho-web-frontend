import { useEffect, useRef, useState } from 'react';
import { ptBR } from 'react-day-picker/locale';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

interface SeletorDataProps {
  nome?: string;
  id?: string;
  placeholder?: string;
  valorInicial?: string;
  obrigatorio?: boolean;
  valor?: string;
  onMudar?: (data: string) => void;
}

function paraTexto(data: Date) {
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const dia = String(data.getDate()).padStart(2, '0');
  return data.getFullYear() + '-' + mes + '-' + dia;
}

function paraData(texto: string) {
  if (!texto) return undefined;
  const [ano, mes, dia] = texto.slice(0, 10).split('-').map(Number);
  return new Date(ano, mes - 1, dia);
}

export function SeletorData({
  nome, id, placeholder = 'Escolha uma data', valorInicial, obrigatorio, valor, onMudar,
}: SeletorDataProps) {
  const [interno, setInterno] = useState(valorInicial ? valorInicial.slice(0, 10) : '');
  const [aberto, setAberto] = useState(false);
  const campo = useRef<HTMLInputElement>(null);
  const texto = valor ?? interno;
  const data = paraData(texto);

  useEffect(() => {
    const formulario = campo.current?.form;
    const limpar = () => setInterno('');
    formulario?.addEventListener('reset', limpar);
    return () => formulario?.removeEventListener('reset', limpar);
  }, []);

  function escolher(dia: Date | undefined) {
    const novo = dia ? paraTexto(dia) : '';
    if (onMudar) onMudar(novo);
    else setInterno(novo);
    setAberto(false);
  }

  return (
    <div className="relative">
      <input ref={campo} name={nome} value={texto} required={obrigatorio} onChange={() => {}}
        tabIndex={-1} aria-hidden="true" className="absolute inset-0 -z-10 opacity-0" />
      <Popover open={aberto} onOpenChange={setAberto}>
        <PopoverTrigger id={id} className="h-8 w-36 rounded-lg border bg-background px-2 text-left text-sm">
          {data ? data.toLocaleDateString('pt-BR') : <span className="text-muted-foreground">{placeholder}</span>}
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0">
          <Calendar mode="single" selected={data} defaultMonth={data} onSelect={escolher} locale={ptBR} />
        </PopoverContent>
      </Popover>
    </div>
  );
}
