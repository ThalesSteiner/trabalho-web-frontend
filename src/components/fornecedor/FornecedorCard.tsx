import type {Fornecedor} from '@/data/fornecedor/fornecedor.types';
import {Button} from '@/components/ui/button';
import {AcoesLinha} from '@/components/comum/AcoesLinha';
import {CategoriasFornecedor} from '@/components/fornecedor/CategoriasFornecedor';
import {formatarCnpj} from '@/data/fornecedor/fornecedor.mapper';

function formatarCnpj(cnpj: string){
  return cnpj.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/,'$1.$2.$3/$4-$5');//formato de cnpj
}

interface FornecedorCardProps{
  fornecedor: Fornecedor;
  desabilitado: boolean;
  onVer: () => void;
  onEditar: () => void;
  onExcluir: () => void;
}

export function FornecedorCard({ fornecedor, desabilitado, onVer, onEditar, onExcluir }: FornecedorCardProps){
  return (
    <article className="flex flex-col justify-between gap-3 rounded-xl border p-4">
      <div className="space-y-3">
        <header>
          <h2 className="font-semibold">{fornecedor.razaoSocial}</h2>
          <p className="text-sm text-muted-foreground">CNPJ {formatarCnpj(fornecedor.cnpj)}</p>
        </header>
        <CategoriasFornecedor categorias={fornecedor.categorias} />
      </div>
      <footer className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="outline" size="sm" disabled={desabilitado} onClick={onVer}>
          Detalhes
        </Button>
        <AcoesLinha desabilitado={desabilitado} onEditar={onEditar} onExcluir={onExcluir} />
      </footer>
    </article>
  );
}
