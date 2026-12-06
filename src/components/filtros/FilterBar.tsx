import { useState, type SubmitEvent } from 'react';
import { Button } from '@/components/ui/button';
import { SeletorData } from '@/components/comum/SeletorData';
import { Label } from '@/components/ui/label';
import type { FiltrosDashboard } from '@/data/dashboard/dashboard.types';
export interface OpcaoLoja {
  id: number;
  nome: string;
}
interface FilterBarProps {
  lojas: OpcaoLoja[];
  valores: FiltrosDashboard;
  onAplicar: (filtros: FiltrosDashboard) => void;
  desabilitado?: boolean;
  comPeriodo?: boolean;
  prefixoId?: string;
}
export function FilterBar({ lojas, valores, onAplicar, desabilitado, comPeriodo = true, prefixoId = 'filtro' }: FilterBarProps) {
  const [lojaId, setLojaId] = useState(valores.lojaId ? String(valores.lojaId) : '');
  const [de, setDe] = useState(valores.de ?? '');
  const [ate, setAte] = useState(valores.ate ?? '');
  const [erro, setErro] = useState<string | null>(null);
  function aplicar(e: SubmitEvent) {
    e.preventDefault();
    if (de && ate && de > ate) return setErro('A data inicial não pode ser depois da data final.');
    setErro(null);
    onAplicar({
      lojaId: lojaId ? Number(lojaId) : undefined,
      de: de || undefined,
      ate: ate || undefined,
    });
  }
  function limpar() {
    setLojaId('');
    setDe('');
    setAte('');
    setErro(null);
    onAplicar({});
  }
  return (
    <form onSubmit={aplicar} noValidate className="flex flex-col gap-2">
      <div className="flex flex-wrap items-end gap-3">
        <div className="flex flex-col gap-2">
          <Label htmlFor={prefixoId + '-loja'}>Loja</Label>
          <select
            id={prefixoId + '-loja'}
            value={lojaId}
            onChange={(e) => setLojaId(e.target.value)}
            className="h-8 min-w-48 rounded-lg border border-input bg-transparent px-2.5 text-sm"
          >
            <option value="">Todas as lojas</option>
            {lojas.map((loja) => (
              <option key={loja.id} value={loja.id}>
                {loja.nome}
              </option>
            ))}
          </select>
        </div>
                {comPeriodo && (
          <>
        <div className="flex flex-col gap-2">
          <Label htmlFor={prefixoId + '-de'}>De</Label>
          <SeletorData id={prefixoId + '-de'} valor={de} onMudar={setDe} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor={prefixoId + '-ate'}>Até</Label>
          <SeletorData id={prefixoId + '-ate'} valor={ate} onMudar={setAte} />
        </div>
        </>
)}
        <Button type="submit" disabled={desabilitado}>
          Filtrar
        </Button>
        <Button type="button" variant="outline" onClick={limpar} disabled={desabilitado}>
          Limpar
        </Button>
      </div>
      {erro && <p className="text-sm text-destructive">{erro}</p>}
    </form>
  );
}