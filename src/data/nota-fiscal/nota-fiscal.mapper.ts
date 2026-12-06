import type { StatusNota } from '@/components/comum/StatusBadge';
import type { NotaFiscal } from './nota-fiscal.types';

export interface LinhaNota {
  uuid: string;
  numero: string;
  chave: string;
  data: string;
  status: StatusNota;
}

export function statusDaNota(nota: NotaFiscal): StatusNota {
  if (nota.cancelada) return 'CANCELADA';
  if (nota.emitidaEm) return 'EMITIDA';
  return 'PENDENTE';
}

export function formatarData(data: string | null) {
  return data ? new Date(data).toLocaleString('pt-BR') : '-';
}

export function formatarValor(valor: number) {
  return 'R$ ' + Number(valor).toFixed(2).replace('.', ',');
}

export function paraLinhaNota(nota: NotaFiscal): LinhaNota {
  return {
    uuid: nota.uuid,
    numero: nota.numero ?? '-',
    chave: nota.chaveAcesso ?? '-',
    data: formatarData(nota.emitidaEm),
    status: statusDaNota(nota),
  };
}
