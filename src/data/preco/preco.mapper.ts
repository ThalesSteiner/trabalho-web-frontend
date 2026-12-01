import type { CriarPreco, EditarPreco, Preco } from './preco.types';

type Campos = Record<string, string>;

function dataLocal(iso: string) {
  const data = new Date(iso);
  return new Date(data.getTime() - data.getTimezoneOffset() * 60000).toISOString().slice(0, -1);
}

export function camposPreco(preco: Preco | null): Campos {
  if (!preco) return { lojaId: '-1' };
  return {
    itemId: String(preco.itemId), lojaId: String(preco.lojaId), valor: String(preco.valor),
    inicioVigencia: dataLocal(preco.inicioVigencia), fimVigencia: preco.fimVigencia ? dataLocal(preco.fimVigencia) : '',
  };
}

export function paraCriarPreco(c: Campos): CriarPreco {
  return {
    itemId: Number(c.itemId), lojaId: Number(c.lojaId), valor: Number(c.valor),
    inicioVigencia: new Date(c.inicioVigencia).toISOString(),
    fimVigencia: c.fimVigencia ? new Date(c.fimVigencia).toISOString() : null,
  };
}

export function paraEditarPreco(c: Campos, anterior: Preco): EditarPreco {
  const mudancas: EditarPreco = {};
  if (Number(c.valor) !== Number(anterior.valor)) mudancas.valor = Number(c.valor);
  const antes = camposPreco(anterior);
  if (c.inicioVigencia !== antes.inicioVigencia && Date.parse(c.inicioVigencia) !== Date.parse(anterior.inicioVigencia))
    mudancas.inicioVigencia = new Date(c.inicioVigencia).toISOString();
  if ((c.fimVigencia || '') !== antes.fimVigencia) {
    const fim = c.fimVigencia ? new Date(c.fimVigencia).toISOString() : null;
    if (fim !== (anterior.fimVigencia ? new Date(anterior.fimVigencia).toISOString() : null)) mudancas.fimVigencia = fim;
  }
  return mudancas;
}

const relogio = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'medium' });
export function exibirVigencia(iso: string | null) {
  return iso ? relogio.format(new Date(iso)) : 'Sem data final';
}