import type { ValoresForm } from '@/components/comum/FormBuilder';
import type { BaixaEstoque, EntradaEstoque } from './estoque.types';
export function paraEntradaEstoque(valores: ValoresForm): EntradaEstoque {
  return {
    lojaId: Number(valores.lojaId),
    itemId: Number(valores.itemId),
    lote: valores.lote.trim(),
    dataValidade: valores.dataValidade || undefined,
    quantidade: Number(valores.quantidade),
  };
}
export function paraBaixaEstoque(valores: ValoresForm): BaixaEstoque {
  return {
    lojaId: Number(valores.lojaId),
    itemId: Number(valores.itemId),
    quantidade: Number(valores.quantidade),
  };
}