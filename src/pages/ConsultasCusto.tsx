import { useEffect, useId, useRef, type ReactNode } from 'react';
import { DetalheCategoriaCusto } from '@/components/categoria-custo/DetalheCategoriaCusto';
import { ComparacaoMensal } from '@/components/custo/ComparacaoMensal';
import { DetalheDespesa } from '@/components/custo/DetalheDespesa';
import { RelatorioPorCategoria } from '@/components/custo/RelatorioPorCategoria';
import { Button } from '@/components/ui/button';
import type { OpcaoCusto } from '@/data/custo/custo.types';
import { useComparacaoMensal, useDetalheCategoriaCusto, useDetalheDespesa, useRelatorioCategorias, type FiltrosRelatorio } from '@/hooks/useConsultasCusto';

export type ConsultaCusto =
  | { tipo: 'despesa'; id: number }
  | { tipo: 'categoria'; id: number }
  | { tipo: 'comparacao' }
  | { tipo: 'relatorio' };

const titulos = {
  despesa: 'Detalhes da despesa', categoria: 'Detalhes da categoria de custo',
  comparacao: 'Comparação de períodos', relatorio: 'Relatório de custos por categoria',
};

function Resultado<T>({ consulta, children }: {
  consulta: { dados: T | null; erro: string | null; recarregar: () => void };
  children: (dados: T) => ReactNode;
}) {
  if (consulta.erro) return <div role="alert" className="space-x-2 text-sm text-destructive">
    {consulta.erro} <Button variant="outline" onClick={consulta.recarregar}>Tentar novamente</Button>
  </div>;
  if (!consulta.dados) return <p role="status">Carregando detalhes...</p>;
  return children(consulta.dados);
}

interface Referencias {
  lojas: OpcaoCusto[];
  categorias: OpcaoCusto[];
  onVerCategoria: (id: number) => void;
}

function ConsultaDespesa({ id, ...referencias }: Referencias & { id: number }) {
  const consulta = useDetalheDespesa(id);
  return <Resultado consulta={consulta}>{(despesa) => <DetalheDespesa despesa={despesa} {...referencias} />}</Resultado>;
}

function ConsultaCategoria({ id }: { id: number }) {
  const consulta = useDetalheCategoriaCusto(id);
  return <Resultado consulta={consulta}>{(dados) => <DetalheCategoriaCusto {...dados} />}</Resultado>;
}

function Comparar({ lojas, lojaId }: { lojas: OpcaoCusto[]; lojaId?: number }) {
  const consulta = useComparacaoMensal(lojaId);
  return <ComparacaoMensal lojas={lojas} {...consulta} />;
}

function Relatorio({ lojas, iniciais }: { lojas: OpcaoCusto[]; iniciais: FiltrosRelatorio }) {
  const consulta = useRelatorioCategorias(iniciais);
  return <RelatorioPorCategoria lojas={lojas} {...consulta} />;
}

interface Props {
  consulta: ConsultaCusto;
  lojas?: OpcaoCusto[];
  categorias?: OpcaoCusto[];
  filtros?: FiltrosRelatorio;
  onVerCategoria: (id: number) => void;
  onFechar: () => void;
}

export function ConsultasCusto({ consulta, lojas = [], categorias = [], filtros = {}, onVerCategoria, onFechar }: Props) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const titulo = useRef<HTMLHeadingElement>(null);
  const tituloId = useId();
  useEffect(() => {
    const elemento = dialogo.current;
    elemento?.showModal();
    return () => elemento?.close();
  }, []);
  useEffect(() => { titulo.current?.focus(); }, [consulta.tipo]);

  return (
    <dialog ref={dialogo} aria-labelledby={tituloId} onCancel={(e) => { e.preventDefault(); onFechar(); }}
      className="m-auto max-h-[85vh] w-[min(94vw,46rem)] space-y-4 overflow-auto rounded-xl border bg-background p-5 text-foreground shadow-lg backdrop:bg-black/40">
      <header className="flex items-center justify-between gap-3">
        <h2 id={tituloId} ref={titulo} tabIndex={-1} className="text-lg font-semibold">{titulos[consulta.tipo]}</h2>
        <Button variant="outline" onClick={onFechar}>Fechar</Button>
      </header>
      {consulta.tipo === 'despesa' && <ConsultaDespesa id={consulta.id} lojas={lojas} categorias={categorias} onVerCategoria={onVerCategoria} />}
      {consulta.tipo === 'categoria' && <ConsultaCategoria id={consulta.id} />}
      {consulta.tipo === 'comparacao' && <Comparar lojas={lojas} lojaId={filtros.lojaId} />}
      {consulta.tipo === 'relatorio' && <Relatorio lojas={lojas} iniciais={filtros} />}
    </dialog>
  );
}
