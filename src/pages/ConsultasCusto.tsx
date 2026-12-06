import { Dialog } from '@base-ui/react/dialog';
import { useEffect, useRef, type ReactNode } from 'react';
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
  const titulo = useRef<HTMLHeadingElement>(null);
  useEffect(() => { titulo.current?.focus(); }, [consulta.tipo]);

  return (
    <Dialog.Root open disablePointerDismissal onOpenChange={(aberto) => { if (!aberto) onFechar(); }}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-black/40" />
        <Dialog.Popup initialFocus={titulo}
          className="fixed top-1/2 left-1/2 z-50 max-h-[85vh] w-[min(94vw,46rem)] -translate-x-1/2 -translate-y-1/2 space-y-4 overflow-auto rounded-xl border bg-background p-5 text-foreground shadow-lg">
          <header className="flex items-center justify-between gap-3">
            <Dialog.Title ref={titulo} tabIndex={-1} className="text-lg font-semibold">{titulos[consulta.tipo]}</Dialog.Title>
            <Button variant="outline" onClick={onFechar}>Fechar</Button>
          </header>
          {consulta.tipo === 'despesa' && <ConsultaDespesa id={consulta.id} lojas={lojas} categorias={categorias} onVerCategoria={onVerCategoria} />}
          {consulta.tipo === 'categoria' && <ConsultaCategoria id={consulta.id} />}
          {consulta.tipo === 'comparacao' && <Comparar lojas={lojas} lojaId={filtros.lojaId} />}
          {consulta.tipo === 'relatorio' && <Relatorio lojas={lojas} iniciais={filtros} />}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
