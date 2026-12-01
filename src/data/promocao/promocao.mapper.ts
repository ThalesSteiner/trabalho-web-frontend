import { formatarMoeda } from '@/data/dashboard/dashboard.mapper';
import { tiposCadastraveis, type CriarPromocao, type EditarPromocao, type Promocao, type TipoPromocao } from './promocao.types';

type Campos = Record<string, string>;

export function ehTipoPromocao(valor: string): valor is TipoPromocao {
  return tiposCadastraveis.some((tipo) => tipo === valor);
}

export function camposPromocao(p: Promocao | null): Campos {
  if (!p) return {};
  return {
    itemId: String(p.itemId), tipoPromocaoId: p.tipoPromocaoId, nome: p.nome,
    valor: String(p.valor ?? ''), qtdLeve: String(p.qtdLeve ?? ''), qtdPague: String(p.qtdPague ?? ''),
  };
}

function dadosPromocao(c: Campos) {
  if (!ehTipoPromocao(c.tipoPromocaoId)) throw new Error('Tipo de promoção inválido.');
  const base = { nome: c.nome.trim(), tipoPromocaoId: c.tipoPromocaoId };
  return c.tipoPromocaoId === 'LEVE_PAGUE'
    ? { ...base, qtdLeve: Number(c.qtdLeve), qtdPague: Number(c.qtdPague) }
    : { ...base, valor: Number(c.valor) };
}

export function paraEditarPromocao(c: Campos): EditarPromocao {
  return dadosPromocao(c);
}

export function paraCriarPromocao(c: Campos): CriarPromocao {
  return { ...dadosPromocao(c), itemId: Number(c.itemId) };
}

export function descreverPromocao(p: Promocao) {
  switch (p.tipoPromocaoId) {
    case 'LEVE_PAGUE': return 'Leve ' + p.qtdLeve + ' e pague ' + p.qtdPague;
    case 'DESCONTO': return Number(p.valor).toLocaleString('pt-BR') + '% de desconto';
    case 'DINHEIRO': return formatarMoeda(Number(p.valor)) + ' de desconto';
    case 'PRECO_FIXO': return 'Preço fixo: ' + formatarMoeda(Number(p.valor));
  }
}