const UM_DIA = 24 * 60 * 60 * 1000;
function diasAteVencer(validade: string) {
  const [ano, mes, dia] = validade.slice(0, 10).split('-').map(Number);
  const hoje = new Date();
  const fim = Date.UTC(ano, mes - 1, dia);
  const inicio = Date.UTC(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
  return Math.round((fim - inicio) / UM_DIA);
}
interface ValidadeBadgeProps {
  validade: string | null;
  diasAviso?: number;
}
export function ValidadeBadge({ validade, diasAviso = 7 }: ValidadeBadgeProps) {
  const dias = validade === null ? null : diasAteVencer(validade);
  let texto = 'OK';
  let cores = 'bg-muted text-muted-foreground';
  if (dias === null) {
    texto = 'Sem validade';
  } else if (dias < 0) {
        texto = 'Vencido';
    cores = 'bg-destructive/10 text-destructive';
  } else if (dias <= diasAviso) {
    texto = dias === 0 ? 'Vence hoje' : `Vence em ${dias} dia${dias === 1 ? '' : 's'}`;
    cores = 'bg-amber-100 text-amber-800';
  }
  return <span className={`rounded-md px-2 py-0.5 text-xs font-medium ${cores}`}>{texto}</span>;
}