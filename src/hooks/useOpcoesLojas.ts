import { useEffect, useState } from 'react';
import type { OpcaoLoja } from '@/components/filtros/FilterBar';
import { paraOpcaoLoja } from '@/data/loja/loja.mapper';
import { lojaService } from '@/services/loja/loja.service';
export function useOpcoesLojas() {
  const [lojas, setLojas] = useState<OpcaoLoja[]>([]);
  useEffect(() => {
    lojaService
      .listar({ page: 1, limit: 100 })
      .then((resposta) => setLojas(resposta.data.map(paraOpcaoLoja)))
      .catch(() => setLojas([]));
  }, []);
  return lojas;
}