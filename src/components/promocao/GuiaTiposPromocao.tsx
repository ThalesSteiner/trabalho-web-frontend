import { Button } from '@/components/ui/button';
import { guiaPromocoes } from '@/data/comercial/consultas';
import { ehTipoPromocao } from '@/data/promocao/promocao.mapper';
import type { OpcaoTipo, TipoPromocao } from '@/data/promocao/promocao.types';

interface Props { tipos: OpcaoTipo[]; onVerTipo: (tipo: TipoPromocao) => void }

export function GuiaTiposPromocao({ tipos, onVerTipo }: Props) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {tipos.map(({ id, nome }) => {
        if (!ehTipoPromocao(id)) return null;
        const { regra, exemplo } = guiaPromocoes[id];
        return (
          <section key={id} aria-label={nome} className="space-y-2 rounded-lg border p-3 text-sm">
            <h3 className="font-semibold">{nome}</h3>
            <p>{regra}</p>
            <p>{exemplo}</p>
            <Button size="sm" variant="outline" onClick={() => onVerTipo(id)}>Ver promoções deste tipo</Button>
          </section>
        );
      })}
    </div>
  );
}
