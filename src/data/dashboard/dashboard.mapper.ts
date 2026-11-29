const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const numero = new Intl.NumberFormat('pt-BR');
export function formatarMoeda(valor: number): string {
  return moeda.format(valor);
}
export function formatarNumero(valor: number): string {
  return numero.format(valor);
}
export function formatarDia(dia: string): string {
  const [ano, mes, diaDoMes] = dia.split('-');
  return `${diaDoMes}/${mes}/${ano}`;
}