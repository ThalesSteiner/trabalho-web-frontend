import {Button} from '@/components/ui/button';
import {CategoriasFornecedor} from '@/components/fornecedor/CategoriasFornecedor';
import {formatarCnpj} from '@/data/fornecedor/fornecedor.mapper';
import type {Fornecedor} from '@/data/fornecedor/fornecedor.types';

interface FornecedorDetalheProps{
  fornecedor: Fornecedor;
  onEditar: () => void;
  onFechar: () => void;
}

export function FornecedorDetalhe({ fornecedor, onEditar, onFechar }: FornecedorDetalheProps){
  return (
    <section aria-label="Detalhes do fornecedor" className="max-w-3xl space-y-4 rounded-xl border p-4">
      <h2 className="font-semibold">{fornecedor.razaoSocial}</h2>
      <dl className="grid gap-3 text-sm sm:grid-cols-2">
        <div className="grid gap-1">
          <dt className="text-muted-foreground">ID</dt>
          <dd>{fornecedor.id}</dd>
        </div>
        <div className="grid gap-1">
          <dt className="text-muted-foreground">CNPJ</dt>
          <dd>{formatarCnpj(fornecedor.cnpj)}</dd>
        </div>
        <div className="grid gap-1 sm:col-span-2">
          <dt className="text-muted-foreground">Categorias</dt>
          <dd><CategoriasFornecedor categorias={fornecedor.categorias} /></dd>
        </div>
      </dl>
      <div className="flex gap-2">
        <Button type="button" onClick={onEditar}>Editar</Button>
        <Button type="button" variant="outline" onClick={onFechar}>Fechar</Button>
      </div>
    </section>
  );
}
