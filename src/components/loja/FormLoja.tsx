import { FormModal } from '@/components/comum/FormModal';
import type { CampoForm, ValoresForm } from '@/components/comum/FormBuilder';
import { paraSalvarLoja, paraValoresForm } from '@/data/loja/loja.mapper';
import type { Loja, SalvarLoja } from '@/data/loja/loja.types';
function coordenadasJuntas(valor: string, valores: ValoresForm) {
  const temLatitude = Boolean(valores.latitude);
  const temLongitude = Boolean(valores.longitude);
  if (temLatitude !== temLongitude && !valor) return 'Informe latitude e longitude juntas.';
  return undefined;
}
const campos: CampoForm[] = [
  { nome: 'nomeLoja', rotulo: 'Nome da loja', tipo: 'text', obrigatorio: true, maxLength: 120 },
  { nome: 'nomeCondominio', rotulo: 'Condomínio', tipo: 'text', maxLength: 120 },
  {
    nome: 'latitude',
    rotulo: 'Latitude',
    tipo: 'number',
    min: -90,
    max: 90,
    passo: 0.000001,
    dica: 'Opcional. Se preencher, preencha a longitude também.',
    validar: coordenadasJuntas,
  },
  {
    nome: 'longitude',
    rotulo: 'Longitude',
    tipo: 'number',
    min: -180,
    max: 180,
    passo: 0.000001,
    validar: coordenadasJuntas,
  },
];
interface FormLojaProps {
  loja?: Loja;
  enviando: boolean;
  erro: string | null;
  onSalvar: (dados: SalvarLoja) => void;
  onCancelar: () => void;
}
export function FormLoja({ loja, enviando, erro, onSalvar, onCancelar }: FormLojaProps) {
  return (
    <FormModal
      titulo={loja ? 'Editar loja' : 'Nova loja'}
      registro={loja?.id ?? 'novo'}
      campos={campos}
      iniciais={loja ? paraValoresForm(loja) : undefined}
      enviando={enviando}
      erro={erro}
      onSalvar={(valores) => onSalvar(paraSalvarLoja(valores))}
      onCancelar={onCancelar}
    />
  );
}