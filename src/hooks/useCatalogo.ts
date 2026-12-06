import { useState } from 'react';
import { paraCardItem } from '@/data/catalogo/catalogo.mapper';
import type { FiltrosCatalogo } from '@/data/catalogo/catalogo.types';
import { catalogoService } from '@/services/catalogo/catalogo.service';
import { useConsulta } from './useConsulta';
import { useListaPaginada } from './useListaPaginada';

function buscarLojas() {
  return catalogoService.listarLojas({ page: 1, limit: 100 });
}

export function useCatalogo() {
  const lojas = useConsulta(buscarLojas);
  const [filtros, setFiltros] = useState<FiltrosCatalogo>({});
  const lista = useListaPaginada(catalogoService.listarItens, filtros, 12);

  function escolherLoja(lojaId: number) {
    setFiltros({ ...filtros, lojaId: lojaId || undefined });
    lista.onMudarPagina(1);
  }

  function filtrar(campos?: FormData) {
    const nome = String(campos?.get('nome') ?? '').trim();
    const categoria = String(campos?.get('categoria') ?? '').trim();
    const disponiveis = campos?.get('disponiveis') === 'on';
    setFiltros({
      lojaId: filtros.lojaId,
      nome: nome || undefined,
      categoria: categoria || undefined,
      disponiveis: disponiveis || undefined,
    });
    lista.onMudarPagina(1);
  }

  return {
    lojas: lojas.dados?.data ?? [],
    carregandoLojas: lojas.carregando,
    erroLojas: lojas.erro,
    recarregarLojas: lojas.recarregar,
    lojaId: filtros.lojaId,
    escolherLoja,
    filtrar,
    itens: { ...lista, linhas: lista.linhas.map(paraCardItem) },
  };
}
