import type { CampoForm, ValoresForm } from '@/components/comum/FormBuilder';
import { FormModal } from '@/components/comum/FormModal';
import { lojaGeral, opcoesReferencia, type Referencia } from '@/data/comercial/referencias';
import { camposPreco } from '@/data/preco/preco.mapper';
import type { Preco } from '@/data/preco/preco.types';

interface Props {
  registro: Preco | null;
  itens: Referencia[];
  lojas: Referencia[];
  erro: string | null;
  enviando: boolean;
  onSalvar: (campos: ValoresForm) => void;
  onCancelar: () => void;
}

export function FormPreco({ registro, itens, lojas, ...acoes }: Props) {
  const campos: CampoForm[] = [
    { nome: 'itemId', rotulo: 'Item (ID)', tipo: 'number', min: 1, max: Number.MAX_SAFE_INTEGER, passo: 1,
      obrigatorio: true, bloqueado: !!registro, opcoes: opcoesReferencia(itens),
      dica: 'Escolha uma sugestão ou digite o ID do item.' },
    { nome: 'lojaId', rotulo: 'Loja (ID)', tipo: 'number', min: -1, max: Number.MAX_SAFE_INTEGER, passo: 1,
      obrigatorio: true, bloqueado: !!registro, opcoes: opcoesReferencia([lojaGeral, ...lojas.filter((l) => l.id > 0)]),
      dica: 'Use -1 para o preço geral ou o ID de uma loja.',
      validar: (v) => Number(v) === 0 ? 'Informe uma loja positiva ou -1.' : undefined },
    { nome: 'valor', rotulo: 'Preço (R$)', tipo: 'number', min: 0.01, max: 99999999.99, passo: 0.01, obrigatorio: true },
    { nome: 'inicioVigencia', rotulo: 'Início da vigência', tipo: 'datetime-local', passo: 0.001, obrigatorio: true,
      dica: 'Use o horário local.' },
    { nome: 'fimVigencia', rotulo: 'Fim da vigência (opcional)', tipo: 'datetime-local', passo: 0.001,
      validar: (fim, c) => fim && Date.parse(fim) <= Date.parse(c.inicioVigencia) ? 'O fim deve ser posterior ao início.' : undefined },
  ];
  return <FormModal {...acoes} registro={registro?.id ?? 'novo'} titulo={registro ? 'Editar preço' : 'Novo preço'}
    campos={campos} iniciais={camposPreco(registro)} />;
}