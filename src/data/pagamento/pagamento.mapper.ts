import type { FormaPagamento, Pagamento } from './pagamento.types';

export interface LinhaPagamento {
  id: string;
  data: string;
  loja: string;
  forma: string;
  valor: string;
  status: Pagamento['status'];
  motivo: string;
}

export function formatarValor(valor: number) {
  return 'R$ ' + Number(valor).toFixed(2).replace('.', ',');
}

export function paraLinhaPagamento(
  pagamento: Pagamento,
  lojas: { id: number; nome: string }[],
  formas: FormaPagamento[],
): LinhaPagamento {
  const loja = lojas.find((l) => l.id === pagamento.lojaId);
  const forma = formas.find((f) => f.id === pagamento.formaPagamentoId);
  return {
    id: pagamento.id,
    data: new Date(pagamento.criadoEm).toLocaleString('pt-BR'),
    loja: loja ? loja.nome : 'Loja ' + pagamento.lojaId,
    forma: forma ? forma.nome : '-',
    valor: formatarValor(pagamento.valor),
    status: pagamento.status,
    motivo: pagamento.motivo ?? '',
  };
}
