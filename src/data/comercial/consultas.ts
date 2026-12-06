import type { Preco } from '@/data/preco/preco.types';
import type { Promocao, TipoPromocao } from '@/data/promocao/promocao.types';

export function situacaoPreco(preco: Preco, agora: number) {
  if (agora < Date.parse(preco.inicioVigencia)) return 'Agendado';
  if (preco.fimVigencia && agora >= Date.parse(preco.fimVigencia)) return 'Encerrado';
  return 'Vigente';
}

export const guiaPromocoes: Record<TipoPromocao, { regra: string; exemplo: string }> = {
  DESCONTO: { regra: 'Reduz o preço de cada unidade por uma porcentagem.', exemplo: 'Com 20% de desconto, R$ 10,00 viram R$ 8,00.' },
  DINHEIRO: { regra: 'Subtrai um valor em reais do preço de cada unidade.', exemplo: 'Com R$ 2,00 de desconto, R$ 10,00 viram R$ 8,00.' },
  PRECO_FIXO: { regra: 'Define um novo preço por unidade.', exemplo: 'Com preço fixo de R$ 7,00, duas unidades saem por R$ 14,00.' },
  LEVE_PAGUE: { regra: 'Ao levar a quantidade indicada, o cliente paga apenas parte das unidades.', exemplo: 'Leve 3 e pague 2: a R$ 10,00 por unidade, o total é R$ 20,00.' },
};

export function exemploDeCompra(promocao: Promocao) {
  const valor = Number(promocao.valor);
  let unitario = 1000;
  let quantidade = 1;
  let total: number;
  switch (promocao.tipoPromocaoId) {
    case 'DESCONTO':
      total = Math.round(unitario * (10000 - Math.round(valor * 100)) / 10000);
      break;
    case 'DINHEIRO': {
      const desconto = Math.round(valor * 100);
      if (desconto >= unitario) unitario = desconto + 1000;
      total = unitario - desconto;
      break;
    }
    case 'PRECO_FIXO':
      total = Math.round(valor * 100);
      if (total > unitario) unitario = total + 1000;
      break;
    case 'LEVE_PAGUE':
      quantidade = Number(promocao.qtdLeve);
      total = unitario * Number(promocao.qtdPague);
      break;
  }
  return { unitario: unitario / 100, quantidade, semOferta: unitario * quantidade / 100, comOferta: total / 100 };
}