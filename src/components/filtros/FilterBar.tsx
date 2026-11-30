import { useState, type SubmitEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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
}
export function FilterBar({ lojas, valores, onAplicar, desabilitado, comPeriodo = true }: FilterBarProps) {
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
          <Label htmlFor="filtro-loja">Loja</Label>
          <select
            id="filtro-loja"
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
          <Label htmlFor="filtro-de">De</Label>
          <Input id="filtro-de" type="date" value={de} onChange={(e) => setDe(e.target.value)} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="filtro-ate">Até</Label>
          <Input id="filtro-ate" type="date" value={ate} onChange={(e) => setAte(e.target.value)} />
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