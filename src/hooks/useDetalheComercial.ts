import { useCallback } from 'react';
import type { Preco } from '@/data/preco/preco.types';
import type { Promocao } from '@/data/promocao/promocao.types';
import { precoService } from '@/services/preco/preco.service';
import { promocaoService } from '@/services/promocao/promocao.service';
import { useConsulta } from './useConsulta';

type Registro = { tipo: 'preco'; preco: Preco; consultadoEm: number } | { tipo: 'promocao'; promocao: Promocao };

export function useDetalheComercial(tipo: Registro['tipo'], id: number) {
  const buscar = useCallback(async (): Promise<Registro> => {
    if (tipo === 'preco') {
      const preco = await precoService.buscarPorId(id);
      return { tipo, preco, consultadoEm: Date.now() };
    }
    return { tipo, promocao: await promocaoService.buscarPorId(id) };
  }, [tipo, id]);
  return useConsulta(buscar);
}