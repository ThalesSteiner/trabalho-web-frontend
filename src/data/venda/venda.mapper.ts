import type { Venda } from './venda.types';

export interface LinhaVenda {
  id: number;
  data: string;
  loja: string;
  item: string;
  quantidade: number;
  valor: string;
  cliente: string;
  forma: string;
  nota: string;
}

export function paraLinhaVenda(venda: Venda): LinhaVenda {
  return {
    id: venda.id,
    data: new Date(venda.dataHoraVenda).toLocaleString('pt-BR'),
    loja: venda.loja,
    item: venda.item,
    quantidade: venda.quantidade,
    valor: 'R$ ' + Number(venda.valorPago).toFixed(2).replace('.', ','),
    cliente: venda.cliente,
    forma: venda.formaPagamento,
    nota: venda.notaNumero ?? '-',
  };
}
