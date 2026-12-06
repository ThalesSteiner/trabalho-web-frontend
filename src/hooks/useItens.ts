import { useState } from 'react';
import type { FiltrosItem, Item, SalvarItem } from '@/data/item/item.types';
import { itemService } from '@/services/item/item.service';
import { useCadastro } from './useCadastro';
import { useListaPaginada } from './useListaPaginada';

export function useItens() {
  const [filtros, setFiltros] = useState<FiltrosItem>({});
  const lista = useListaPaginada(itemService.listar, filtros);
  const cadastro = useCadastro<Item, SalvarItem>(itemService, lista.onTentarNovamente);

  function filtrar(campos?: FormData) {
    const nome = String(campos?.get('nome') ?? '').trim();
    const categoria = String(campos?.get('categoria') ?? '').trim();
    setFiltros({ nome: nome || undefined, categoria: categoria || undefined });
    lista.onMudarPagina(1);
  }

  return { lista, cadastro, filtrar };
}
