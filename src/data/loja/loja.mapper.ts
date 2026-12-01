import type { OpcaoLoja } from '@/components/filtros/FilterBar';
import type { ValoresForm } from '@/components/comum/FormBuilder';
import type { Loja, SalvarLoja } from './loja.types';
export function paraOpcaoLoja(loja: Loja): OpcaoLoja {
  return { id: loja.id, nome: loja.nomeLoja };
}
export function paraValoresForm(loja: Loja): ValoresForm {
  return {
    nomeLoja: loja.nomeLoja,
    nomeCondominio: loja.nomeCondominio ?? '',
    latitude: loja.latitude === null ? '' : String(loja.latitude),
    longitude: loja.longitude === null ? '' : String(loja.longitude),
  };
}
export function paraSalvarLoja(valores: ValoresForm): SalvarLoja {
  return {
    nomeLoja: valores.nomeLoja.trim(),
    nomeCondominio: valores.nomeCondominio?.trim() || undefined,
    latitude: valores.latitude ? Number(valores.latitude) : undefined,
    longitude: valores.longitude ? Number(valores.longitude) : undefined,
  };
}