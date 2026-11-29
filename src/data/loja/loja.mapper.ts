import type { OpcaoLoja } from '@/components/filtros/FilterBar';
import type { Loja } from './loja.types';
export function paraOpcaoLoja(loja: Loja): OpcaoLoja {
  return { id: loja.id, nome: loja.nomeLoja };
}