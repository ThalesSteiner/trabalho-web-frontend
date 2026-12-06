import { useId, useState, type SubmitEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { OpcaoCusto, ResumoCusto } from '@/data/custo/custo.types';
import { rotuloMes, validarMeses, type MesesComparados } from '@/data/custo/relatorios.mapper';
import { formatarMoeda } from '@/data/dashboard/dashboard.mapper';

interface Props {
  lojas: OpcaoCusto[];
  meses: MesesComparados;
  dados: { base: ResumoCusto; comparado: ResumoCusto } | null;
  erro: string | null;
  carregando: boolean;
  comparar: (filtros: MesesComparados) => void;
  recarregar: () => void;
}

export function ComparacaoMensal({ lojas, meses, dados, erro, carregando, comparar, recarregar }: Props) {
  const idLoja = useId();
  const [aviso, setAviso] = useState<string | null>(null);
  function enviar(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();
    const campos = new FormData(evento.currentTarget);
    const mesBase = String(campos.get('base') ?? '');
    const mesComparado = String(campos.get('comparado') ?? '');
    const mensagem = validarMeses(mesBase, mesComparado);
    setAviso(mensagem);
    if (mensagem) return;
    const loja = campos.get('loja');
    comparar({ mesBase, mesComparado, lojaId: loja ? Number(loja) : undefined });
  }

  const diferenca = dados ? Math.round(dados.comparado.totalGasto * 100) - Math.round(dados.base.totalGasto * 100) : 0;
  return (
    <div className="space-y-4">
      <form className="flex flex-wrap items-end gap-3 text-sm" onSubmit={enviar} noValidate>
        <div className="grid gap-1">
          <label htmlFor={idLoja}>Loja</label>
          <select id={idLoja} name="loja" defaultValue={meses.lojaId ?? ''} className="h-8 rounded-lg border bg-background px-2">
            <option value="">Todas as lojas</option>
            {lojas.map((loja) => <option key={loja.id} value={loja.id}>{loja.nome}</option>)}
          </select>
        </div>
        <label className="grid gap-1">Mês base<Input type="month" name="base" required defaultValue={meses.mesBase} /></label>
        <label className="grid gap-1">Mês comparado<Input type="month" name="comparado" required defaultValue={meses.mesComparado} /></label>
        <Button type="submit">Comparar</Button>
      </form>
      {aviso && <p role="alert" className="text-sm text-destructive">{aviso}</p>}
      {carregando && <p role="status">Consultando os dois meses...</p>}
      {erro && <div role="alert" className="space-x-2 text-sm text-destructive">{erro} <Button variant="outline" onClick={recarregar}>Tentar novamente</Button></div>}
      {dados && (
        <section aria-label="Resultado da comparação" className="space-y-2 text-sm">
          <p>{rotuloMes(meses.mesBase)} · {formatarMoeda(dados.base.totalGasto)} · Despesas: {dados.base.quantidadeDespesas}</p>
          <p>{rotuloMes(meses.mesComparado)} · {formatarMoeda(dados.comparado.totalGasto)} · Despesas: {dados.comparado.quantidadeDespesas}</p>
          <p className="font-semibold">{diferenca === 0 ? 'O gasto foi igual nos dois meses.' :
            (diferenca > 0 ? 'Aumento de ' : 'Redução de ') + formatarMoeda(Math.abs(diferenca) / 100)}</p>
          {!dados.base.quantidadeDespesas && !dados.comparado.quantidadeDespesas && <p role="status">Nenhuma despesa nos meses selecionados.</p>}
        </section>
      )}
    </div>
  );
}
