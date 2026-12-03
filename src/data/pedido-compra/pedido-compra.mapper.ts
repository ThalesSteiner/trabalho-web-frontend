import type { CriarPedidoCompra, EditarPedidoCompra, FiltrosPedidoCompra, OpcaoPedidoCompra, PedidoCompra } from './pedido-compra.types';

const texto = (form: FormData, nome: string) => String(form.get(nome) ?? '').trim();
const numeroOpcional = (form: FormData, nome: string) => {
  const valor = texto(form, nome);
  return valor === '' ? undefined : Number(valor);
};

export function paraCriarPedidoCompra(form: FormData): CriarPedidoCompra{
  const dataValidade = texto(form, 'dataValidade');
  return {
    lojaId: Number(form.get('lojaId')),
    itemId: Number(form.get('itemId')),
    fornecedorId: Number(form.get('fornecedorId')),
    quantidade: Number(form.get('quantidade')),
    custoUnitario: Number(form.get('custoUnitario')),
    lote: texto(form, 'lote'),
    ...(dataValidade ? { dataValidade } : {})
  };
}

export function paraEditarPedidoCompra(form: FormData): EditarPedidoCompra{
  return {
    fornecedorId: Number(form.get('fornecedorId')),
    custoUnitario: Number(form.get('custoUnitario'))
  };
}

export function paraFiltrosPedidoCompra(form: FormData): FiltrosPedidoCompra{
  return {
    lojaId: numeroOpcional(form, 'lojaId'),
    itemId: numeroOpcional(form, 'itemId'),
    fornecedorId: numeroOpcional(form, 'fornecedorId'),
    quantidadeMin: numeroOpcional(form, 'quantidadeMin'),
    quantidadeMax: numeroOpcional(form, 'quantidadeMax')
  };
}

export function totalDoPedido(p: Pick<PedidoCompra, 'custoUnitario' | 'quantidade'>){
  return (Math.round(p.custoUnitario * 100) * p.quantidade) / 100;
}

export function nomeDaOpcao(lista: OpcaoPedidoCompra[], id: number){
  return lista.find((o) => o.id === id)?.nome ?? '#' + id;
}

export function formatarData(data: string){
  return data.slice(0, 10).split('-').reverse().join('/');
}

export const formatarMoeda = (valor: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(valor);
