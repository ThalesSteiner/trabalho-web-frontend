import type { ItemCatalogo, PromocaoCatalogo } from './catalogo.types';

export interface CardItem {
  id: number;
  nome: string;
  categoria: string;
  preco: number;
  precoOriginal: number;
  promocao: string | null;
  estoque: number;
  esgotado: boolean;
}

function precoComPromocao(preco: number, promocao: PromocaoCatalogo | null) {
  if (promocao === null || promocao.valor === null) return preco;
  if (promocao.tipo === 'DESCONTO') return preco - (preco * promocao.valor) / 100;
  if (promocao.tipo === 'DINHEIRO') return preco - promocao.valor;
  if (promocao.tipo === 'PRECO_FIXO') return promocao.valor;
  return preco;
}

function textoPromocao(promocao: PromocaoCatalogo | null) {
  if (promocao === null) return null;
  if (promocao.tipo === 'LEVE_PAGUE') return 'Leve ' + promocao.qtdLeve + ' pague ' + promocao.qtdPague;
  return promocao.nome;
}

export function paraCardItem(item: ItemCatalogo): CardItem {
  return {
    id: item.id,
    nome: item.nome,
    categoria: item.categoria ?? 'Sem categoria',
    preco: precoComPromocao(item.preco, item.promocao),
    precoOriginal: item.preco,
    promocao: textoPromocao(item.promocao),
    estoque: item.estoque,
    esgotado: item.estoque <= 0,
  };
}
