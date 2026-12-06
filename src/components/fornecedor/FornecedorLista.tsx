import { FornecedorCard } from '@/components/fornecedor/FornecedorCard';
import type { Fornecedor } from '@/data/fornecedor/fornecedor.types';

interface FornecedorListaProps {
  fornecedores: Fornecedor[];
  carregando: boolean;
  erro: string | null;
  desabilitado: boolean;
  onVer: (fornecedor: Fornecedor) => void;
  onEditar: (fornecedor: Fornecedor) => void;
  onExcluir: (fornecedor: Fornecedor) => void;
}

export function FornecedorLista({fornecedores, carregando, erro, desabilitado, onVer, onEditar, onExcluir}: FornecedorListaProps){
  if (erro) return <p role="alert" className="text-sm text-destructive">{erro}</p>;
  if (carregando) return <p role="status" className="text-sm">Carregando...</p>;
  if (fornecedores.length === 0) return <p role="status" className="text-sm">Nenhum fornecedor encontrado.</p>;
  return (
    <section aria-label="Lista de fornecedores" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {fornecedores.map((f) => (
        <FornecedorCard key={f.id} fornecedor={f} desabilitado={desabilitado}
          onVer={() => onVer(f)} onEditar={() => onEditar(f)} onExcluir={() => onExcluir(f)} />
      ))}
    </section>
  );
}
