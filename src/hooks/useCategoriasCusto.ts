import { useState } from 'react';
import type { CategoriaCusto, FiltrosCategoriaCusto, SalvarCategoriaCusto } from '@/data/categoria-custo/categoria-custo.types';
import { categoriaCustoService } from '@/services/categoria-custo/categoria-custo.service';
import { useCadastro } from './useCadastro';
import { useListaPaginada } from './useListaPaginada';

export function useCategoriasCusto() {
  const [filtros, setFiltros] = useState<FiltrosCategoriaCusto>({});
  const lista = useListaPaginada(categoriaCustoService.listar, filtros);
  const cadastro = useCadastro<CategoriaCusto, SalvarCategoriaCusto>(categoriaCustoService, lista.onTentarNovamente);

  function filtrar(campos?: FormData) {
    const id = campos?.get('id');
    const nome = String(campos?.get('nome') ?? '').trim();
    setFiltros({ id: id ? Number(id) : undefined, nome: nome || undefined });
    lista.onMudarPagina(1);
  }

  return { lista, cadastro, filtrar };
}
