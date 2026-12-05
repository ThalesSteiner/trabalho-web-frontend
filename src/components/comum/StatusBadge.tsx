export type StatusPagamento = 'PENDENTE' | 'APROVADO' | 'RECUSADO' | 'ESTORNADO';
export type StatusNota = 'PENDENTE' | 'EMITIDA' | 'CANCELADA';

const AMARELO = 'bg-amber-100 text-amber-800';
const VERDE = 'bg-emerald-100 text-emerald-800';
const VERMELHO = 'bg-destructive/10 text-destructive';
const CINZA = 'bg-muted text-muted-foreground';

const estilos = {
  pagamento: {
    PENDENTE: { texto: 'Pendente', cores: AMARELO },
    APROVADO: { texto: 'Aprovado', cores: VERDE },
    RECUSADO: { texto: 'Recusado', cores: VERMELHO },
    ESTORNADO: { texto: 'Estornado', cores: CINZA },
  },
  nota: {
    PENDENTE: { texto: 'Não emitida', cores: AMARELO },
    EMITIDA: { texto: 'Emitida', cores: VERDE },
    CANCELADA: { texto: 'Cancelada', cores: VERMELHO },
  },
};

type StatusBadgeProps =
  | { tipo: 'pagamento'; status: StatusPagamento }
  | { tipo: 'nota'; status: StatusNota };

export function StatusBadge({ tipo, status }: StatusBadgeProps) {
  const estilo = (estilos[tipo] as Record<string, { texto: string; cores: string }>)[status];
  const texto = estilo?.texto ?? status;
  const cores = estilo?.cores ?? CINZA;
  return <span className={`rounded-md px-2 py-0.5 text-xs font-medium ${cores}`}>{texto}</span>;
}
