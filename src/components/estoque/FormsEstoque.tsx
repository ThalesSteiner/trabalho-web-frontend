import { FormModal } from '@/components/comum/FormModal';
import type { CampoForm } from '@/components/comum/FormBuilder';
import type { OpcaoLoja } from '@/components/filtros/FilterBar';
import { paraBaixaEstoque, paraEntradaEstoque } from '@/data/estoque/estoque.mapper';
import type { BaixaEstoque, EntradaEstoque } from '@/data/estoque/estoque.types';
import type { Item } from '@/data/item/item.types';
function camposLojaEItem(lojas: OpcaoLoja[], itens: Item[]): CampoForm[] {
  return [
    {
      nome: 'lojaId',
      rotulo: 'Loja',
      tipo: 'select',
      obrigatorio: true,
      opcoes: lojas.map((loja) => ({ valor: loja.id, rotulo: loja.nome })),
    },
    {
      nome: 'itemId',
      rotulo: 'Item',
      tipo: 'select',
      obrigatorio: true,
      opcoes: itens.map((item) => ({ valor: item.id, rotulo: item.nome })),
    },
  ];
}
const campoQuantidade: CampoForm = {
  nome: 'quantidade',
  rotulo: 'Quantidade',
  tipo: 'number',
  obrigatorio: true,
  min: 1,
  max: 100000,
  passo: 1,
};
function validadeNaoVencida(valor: string) {
  const hoje = new Date().toLocaleDateString('en-CA');
  if (valor && valor < hoje) return 'Não é possível dar entrada em um lote já vencido.';
  return undefined;
}
interface FormEstoqueProps<T> {
  lojas: OpcaoLoja[];
  itens: Item[];
  enviando: boolean;
  erro: string | null;
  onSalvar: (dados: T) => void;
  onCancelar: () => void;
}
export function FormEntrada({ lojas, itens, enviando, erro, onSalvar, onCancelar }: FormEstoqueProps<EntradaEstoque>) {
  const campos: CampoForm[] = [
    ...camposLojaEItem(lojas, itens),
    { nome: 'lote', rotulo: 'Lote', tipo: 'text', obrigatorio: true, maxLength: 60 },
    {
      nome: 'dataValidade',
      rotulo: 'Validade',
      tipo: 'date',
      dica: 'Deixe em branco se o produto não vence.',
      validar: validadeNaoVencida,
    },
    campoQuantidade,
  ];
  return (
    <FormModal
      titulo="Registrar entrada"
      registro="novo"
      campos={campos}
      enviando={enviando}
      erro={erro}
      onSalvar={(valores) => onSalvar(paraEntradaEstoque(valores))}
      onCancelar={onCancelar}
    />
  );
}
export function FormBaixa({ lojas, itens, enviando, erro, onSalvar, onCancelar }: FormEstoqueProps<BaixaEstoque>) {
  const campos: CampoForm[] = [...camposLojaEItem(lojas, itens), campoQuantidade];
  return (
    <FormModal
      titulo="Registrar baixa"
      registro="novo"
      campos={campos}
      enviando={enviando}
      erro={erro}
      onSalvar={(valores) => onSalvar(paraBaixaEstoque(valores))}
      onCancelar={onCancelar}
    />
  );
}