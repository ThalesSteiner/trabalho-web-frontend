import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { NavegacaoPagina } from '@/components/comum/NavegacaoPagina';
import { FornecedorCard } from '@/components/fornecedor/FornecedorCard';
import { useFornecedores } from '@/hooks/useFornecedores';
import type { FiltrosFornecedor } from '@/data/fornecedor/fornecedor.types';

function lerFiltros(form: FormData): FiltrosFornecedor{
  const texto = (nome: string) => String(form.get(nome) ?? '').trim() || undefined;
  return { razaoSocial: texto('razaoSocial'), cnpj: texto('cnpj'), categoria: texto('categoria') };
}

export function FornecedoresPage(){
  const { aplicarFiltros, fornecedores, mudarPagina, carregando, erro } = useFornecedores();

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-2xl font-semibold">Fornecedores</h1>
      </header>
      <form aria-label="Filtros de fornecedores" className="flex flex-wrap items-end gap-3 text-sm"
        onSubmit={(e) => { e.preventDefault(); aplicarFiltros(lerFiltros(new FormData(e.currentTarget))); }}
        onReset={() => aplicarFiltros({})}>
        <label className="grid gap-1">Razão social <Input name="razaoSocial" type="search" maxLength={120} /></label>
        <label className="grid gap-1">CNPJ <Input name="cnpj" inputMode="numeric" maxLength={14} /></label>
        <label className="grid gap-1">Categoria <Input name="categoria" type="search" maxLength={60} /></label>
        <Button type="submit">Buscar</Button>
        <Button type="reset" variant="outline">Limpar</Button>
      </form>
      {erro && <p role="alert" className="text-sm text-destructive">{erro}</p>}
      {carregando && <p role="status" className="text-sm">Carregando...</p>}
      {!carregando && !erro && fornecedores?.dados.length === 0 && (
        <p role="status" className="text-sm">Nenhum fornecedor encontrado.</p>
      )}
      <section aria-label="Lista de fornecedores" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {fornecedores?.dados.map((f) => <FornecedorCard key={f.id} fornecedor={f} />)}
      </section>
      {fornecedores && (
        <NavegacaoPagina pagina={fornecedores.pagina} totalPaginas={fornecedores.totalPaginas}
          desabilitado={carregando} onMudar={mudarPagina} />
      )}
    </div>
  );
}
