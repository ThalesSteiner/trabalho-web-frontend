import type {Fornecedor} from '@/data/fornecedor/fornecedor.types';

function formatarCnpj(cnpj: string){
  return cnpj.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/,'$1.$2.$3/$4-$5');//formato de cnpj
}

export function FornecedorCard({ fornecedor }:{ fornecedor: Fornecedor }){
  return (
    <article className="space-y-3 rounded-xl border p-4">
      <header>
        <h2 className="font-semibold">{fornecedor.razaoSocial}</h2>
        <p className="text-sm text-muted-foreground">CNPJ {formatarCnpj(fornecedor.cnpj)}</p>
      </header>
      <ul aria-label="Categorias" className="flex flex-wrap gap-1.5">
        {fornecedor.categorias.map((categoria) => (
          <li key={categoria} className="rounded-full border px-2 py-0.5 text-xs">{categoria}</li>
        ))}
      </ul>
    </article>
  );
}
