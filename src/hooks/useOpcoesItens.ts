import { useEffect, useState } from 'react';
import type { Item } from '@/data/item/item.types';
import { itemService } from '@/services/item/item.service';
export function useOpcoesItens() {
  const [itens, setItens] = useState<Item[]>([]);
  useEffect(() => {
    itemService
      .listar({ page: 1, limit: 100 })
      .then((resposta) => setItens(resposta.data))
      .catch(() => setItens([]));
  }, []);
  return itens;
}