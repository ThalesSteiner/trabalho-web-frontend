import type { CampoForm, ValoresForm } from '@/components/comum/FormBuilder';
import { FormModal } from '@/components/comum/FormModal';
import { opcoesReferencia, type Referencia } from '@/data/comercial/referencias';
import { camposPromocao } from '@/data/promocao/promocao.mapper';
import type { OpcaoTipo, Promocao } from '@/data/promocao/promocao.types';

interface Props {
  registro: Promocao | null;
  itens: Referencia[];
  tipos: OpcaoTipo[];
  erro: string | null;
  enviando: boolean;
  onSalvar: (campos: ValoresForm) => void;
  onCancelar: () => void;
}

export function FormPromocao({ registro, itens, tipos, ...acoes }: Props) {
  const levePague = (c: ValoresForm) => c.tipoPromocaoId === 'LEVE_PAGUE';
  const campos: CampoForm[] = [
    { nome: 'itemId', rotulo: 'Item (ID)', tipo: 'number', min: 1, max: Number.MAX_SAFE_INTEGER, passo: 1,
      obrigatorio: true, bloqueado: !!registro, opcoes: opcoesReferencia(itens),
      dica: 'Escolha uma sugestão ou digite o ID do item.' },
    { nome: 'nome', rotulo: 'Nome da promoção', tipo: 'text', obrigatorio: true, maxLength: 120 },
    { nome: 'tipoPromocaoId', rotulo: 'Tipo de promoção', tipo: 'select', obrigatorio: true,
      opcoes: tipos.map((t) => ({ valor: t.id, rotulo: t.nome })) },
    { nome: 'valor', rotulo: 'Desconto (%)', tipo: 'number', obrigatorio: true, min: 0.01, passo: 0.01, max: 100,
      visivel: (c) => c.tipoPromocaoId === 'DESCONTO' },
    { nome: 'valor', rotulo: 'Desconto (R$)', tipo: 'number', obrigatorio: true, min: 0.01, passo: 0.01, max: 99999999.99,
      visivel: (c) => c.tipoPromocaoId === 'DINHEIRO' },
    { nome: 'valor', rotulo: 'Preço promocional (R$)', tipo: 'number', obrigatorio: true, min: 0.01, passo: 0.01, max: 99999999.99,
      visivel: (c) => c.tipoPromocaoId === 'PRECO_FIXO' },
    { nome: 'qtdLeve', rotulo: 'Quantidade que leva', tipo: 'number', obrigatorio: true, min: 1, max: 2147483647, passo: 1, visivel: levePague },
    { nome: 'qtdPague', rotulo: 'Quantidade que paga', tipo: 'number', obrigatorio: true, min: 1, max: 2147483647, passo: 1, visivel: levePague,
      validar: (v, c) => Number(v) >= Number(c.qtdLeve) ? 'A quantidade paga deve ser menor que a quantidade levada.' : undefined },
  ];
  return <FormModal {...acoes} registro={registro?.id ?? 'novo'} titulo={registro ? 'Editar promoção' : 'Nova promoção'}
    campos={campos} iniciais={camposPromocao(registro)} />;
}
