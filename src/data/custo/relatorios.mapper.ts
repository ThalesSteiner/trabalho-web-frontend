export interface MesesComparados {
  mesBase: string;
  mesComparado: string;
  lojaId?: number;
}

function mesLocal(data: Date) {
  return String(data.getFullYear()) + '-' + String(data.getMonth() + 1).padStart(2, '0');
}

export function mesesIniciais(lojaId?: number): MesesComparados {
  const hoje = new Date();
  const anterior = new Date(hoje.getFullYear(), hoje.getMonth() - 1, 1);
  return { mesBase: mesLocal(anterior), mesComparado: mesLocal(hoje), lojaId };
}

export function validarMeses(base: string, comparado: string) {
  const formato = /^(?!0000)\d{4}-(0[1-9]|1[0-2])$/;
  if (!formato.test(base) || !formato.test(comparado)) return 'Informe dois meses válidos.';
  if (base >= comparado) return 'O mês comparado deve ser posterior ao mês base.';
  return null;
}

export function periodoDoMes(mes: string) {
  const [ano, numeroMes] = mes.split('-').map(Number);
  const fim = new Date(0);
  fim.setUTCFullYear(ano, numeroMes, 0);
  return { de: mes + '-01', ate: mes + '-' + fim.getUTCDate() };
}

export function rotuloMes(mes: string) {
  const [ano, numeroMes] = mes.split('-');
  return numeroMes + '/' + ano;
}

const percentual = new Intl.NumberFormat('pt-BR', { style: 'percent', maximumFractionDigits: 1 });

export function participacaoNoTotal(valor: number, total: number) {
  return percentual.format(total > 0 ? valor / total : 0);
}
