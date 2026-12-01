import type { ListaPaginada, Paginacao } from '@/data/comum/paginacao.types';
import { paraOpcaoLoja } from '@/data/loja/loja.mapper';
import { categoriaCustoService } from '@/services/categoria-custo/categoria-custo.service';
import { lojaService } from '@/services/loja/loja.service';
import { useConsulta } from './useConsulta';

async function listarOpcoes<T>(listar: (params: Paginacao) => Promise<ListaPaginada<T>>) {
  const itens: T[] = [];
  for (let page = 1; ; page++) {
    const resposta = await listar({ page, limit: 100 });
    itens.push(...resposta.data);
    if (!resposta.data.length || itens.length >= resposta.total) return itens;
  }
}

async function buscarOpcoes() {
  const [lojas, categorias] = await Promise.all([listarOpcoes(lojaService.listar), listarOpcoes(categoriaCustoService.listar)]);
  return { lojas: [{ id: -1, nome: 'Matriz' }, ...lojas.map(paraOpcaoLoja)], categorias };
}

export function useOpcoesCusto() {
  return useConsulta(buscarOpcoes);
}
