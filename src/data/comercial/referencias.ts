export interface Referencia { id: number; nome: string }

export const lojaGeral: Referencia = { id: -1, nome: 'Todas as lojas (preço geral)' };

export function nomeItem(id: number, itens: Referencia[]) {
  return itens.find((item) => item.id === id)?.nome ?? 'Item #' + id;
}

export function nomeLoja(id: number, lojas: Referencia[]) {
  return id === -1 ? 'Todas as lojas' : lojas.find((loja) => loja.id === id)?.nome ?? 'Loja #' + id;
}

export function opcoesReferencia(lista: Referencia[]) {
  return lista.map(({ id, nome }) => ({ valor: id, rotulo: nome }));
}

export function numeroFiltro(campos: FormData, nome: string) {
  const valor = String(campos.get(nome) ?? '').trim();
  return valor === '' ? undefined : Number(valor);
} 