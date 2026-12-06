import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {paraFiltrosFornecedor} from '@/data/fornecedor/fornecedor.mapper';
import type {FiltrosFornecedor} from '@/data/fornecedor/fornecedor.types';

interface FornecedorFiltrosProps{
  onFiltrar: (filtros: FiltrosFornecedor) => void;
}

export function FornecedorFiltros({ onFiltrar }: FornecedorFiltrosProps){
  return (
    <form aria-label="Filtros de fornecedores" className="flex flex-wrap items-end gap-3 text-sm"
      onSubmit={(e) => { e.preventDefault(); onFiltrar(paraFiltrosFornecedor(new FormData(e.currentTarget))); }}
      onReset={() => onFiltrar({})}>
      <label className="grid gap-1">Razão social <Input name="razaoSocial" type="search" maxLength={120} /></label>
      <label className="grid gap-1">CNPJ <Input name="cnpj" inputMode="numeric" maxLength={18} /></label>
      <label className="grid gap-1">Categoria <Input name="categoria" type="search" maxLength={60} /></label>
      <Button type="submit">Buscar</Button>
      <Button type="reset" variant="outline">Limpar</Button>
    </form>
  );
}
