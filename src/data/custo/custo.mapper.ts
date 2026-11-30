import { formatarDia, formatarMoeda } from '@/data/dashboard/dashboard.mapper';
import type { Custo, OpcaoCusto, SalvarCusto } from './custo.types';

export function paraLinhaCusto(custo: Custo, lojas: OpcaoCusto[], categorias: OpcaoCusto[]) {
  return {
    id: custo.id,
    data: formatarDia(custo.dataCusto.slice(0, 10)),
    loja: custo.lojaId === -1 ? 'Matriz' : lojas.find((l) => l.id === custo.lojaId)?.nome ?? 'Loja ' + custo.lojaId,
    categoria: categorias.find((c) => c.id === custo.categoriaCustoId)?.nome ?? 'Categoria ' + custo.categoriaCustoId,
    descricao: custo.descricao || '—',
    valor: formatarMoeda(custo.valor),
  };
}

export function paraSalvarCusto(campos: FormData): SalvarCusto {
  return {
    dataCusto: String(campos.get('dataCusto')),
    lojaId: Number(campos.get('lojaId')),
    categoriaCustoId: Number(campos.get('categoriaCustoId')),
    valor: Number(campos.get('valor')),
    descricao: String(campos.get('descricao') ?? '').trim(),
  };
}
