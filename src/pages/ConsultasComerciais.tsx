import { Dialog } from '@base-ui/react/dialog';
import { DetalhePreco } from '@/components/preco/DetalhePreco';
import { DetalhePromocao } from '@/components/promocao/DetalhePromocao';
import { GuiaTiposPromocao } from '@/components/promocao/GuiaTiposPromocao';
import { Button } from '@/components/ui/button';
import type { Referencia } from '@/data/comercial/referencias';
import type { OpcaoTipo, TipoPromocao } from '@/data/promocao/promocao.types';
import { useDetalheComercial } from '@/hooks/useDetalheComercial';

type Consulta =
  | { tipo: 'preco'; id: number; itens: Referencia[]; lojas: Referencia[] }
  | { tipo: 'promocao'; id: number; itens: Referencia[]; tipos: OpcaoTipo[] }
  | { tipo: 'guia'; tipos: OpcaoTipo[]; onVerTipo: (tipo: TipoPromocao) => void };

const titulos = { preco: 'Detalhes do preço', promocao: 'Detalhes da promoção', guia: 'Guia de tipos de promoção' };

function RegistroComercial({ consulta }: { consulta: Exclude<Consulta, { tipo: 'guia' }> }) {
  const { dados, erro, recarregar } = useDetalheComercial(consulta.tipo, consulta.id);
  if (erro) return <div role="alert" className="space-x-2 text-sm text-destructive">
    {erro} <Button variant="outline" onClick={recarregar}>Tentar novamente</Button>
  </div>;
  if (dados?.tipo === 'preco' && consulta.tipo === 'preco') {
    return <DetalhePreco preco={dados.preco} consultadoEm={dados.consultadoEm} itens={consulta.itens} lojas={consulta.lojas} />;
  }
  if (dados?.tipo === 'promocao' && consulta.tipo === 'promocao') {
    return <DetalhePromocao promocao={dados.promocao} itens={consulta.itens} tipos={consulta.tipos} />;
  }
  return <p role="status">Carregando detalhes...</p>;
}

export function ConsultasComerciais({ consulta, onFechar }: { consulta: Consulta; onFechar: () => void }) {
  return (
    <Dialog.Root open onOpenChange={(aberto) => { if (!aberto) onFechar(); }}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-black/40" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 max-h-[85vh] w-[min(94vw,40rem)] -translate-x-1/2 -translate-y-1/2 space-y-4 overflow-auto rounded-xl border bg-background p-5 text-foreground shadow-lg">
          <header className="flex items-center justify-between gap-3">
            <Dialog.Title className="text-lg font-semibold">{titulos[consulta.tipo]}</Dialog.Title>
            <Dialog.Close render={<Button variant="outline" />}>Fechar</Dialog.Close>
          </header>
          {consulta.tipo === 'guia' ? <GuiaTiposPromocao tipos={consulta.tipos} onVerTipo={consulta.onVerTipo} /> :
            <RegistroComercial consulta={consulta} />}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
