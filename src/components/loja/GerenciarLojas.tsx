import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { AcoesLinha } from '@/components/comum/AcoesLinha';
import { ConfirmDialog } from '@/components/comum/ConfirmDialog';
import { DataTable } from '@/components/comum/DataTable';
import type { ListaPaginada } from '@/data/comum/paginacao.types';
import type { FiltrosLoja, Loja, SalvarLoja } from '@/data/loja/loja.types';
import { FormLoja } from './FormLoja';
type Acao = { tipo: 'criar' } | { tipo: 'editar'; loja: Loja } | { tipo: 'excluir'; loja: Loja } | null;
function textoDaBusca(campos: FormData, nome: string) {
  return String(campos.get(nome) ?? '').trim() || undefined;
}
interface GerenciarLojasProps {
  aplicarFiltros: (filtros: FiltrosLoja) => void;
  lojas: ListaPaginada<Loja> | null;
  mudarPagina: (pagina: number) => void;
  carregando: boolean;
  erro: string | null;
  salvar: (dados: SalvarLoja, id?: number) => Promise<boolean>;
  excluir: (id: number) => Promise<boolean>;
  salvando: boolean;
  erroAcao: string | null;
  limparErroAcao: () => void;
}
export function GerenciarLojas({
  aplicarFiltros,
  lojas,
  mudarPagina,
  carregando,
  erro,
  salvar,
  excluir,
  salvando,
  erroAcao,
  limparErroAcao,
}: GerenciarLojasProps) {
  const [acao, setAcao] = useState<Acao>(null);
  function abrir(novaAcao: Acao) {
    limparErroAcao();
    setAcao(novaAcao);
  }
  async function salvarLoja(dados: SalvarLoja) {
    const id = acao?.tipo === 'editar' ? acao.loja.id : undefined;
    if (await salvar(dados, id)) setAcao(null);
  }
  async function excluirLoja() {
    if (acao?.tipo === 'excluir' && (await excluir(acao.loja.id))) setAcao(null);
  }
  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-semibold">Lojas</h1>
        <Button onClick={() => abrir({ tipo: 'criar' })} disabled={salvando}>
          Nova loja
        </Button>
      </header>
      <DataTable
        titulo="Lista de lojas"
        linhas={lojas?.data ?? []}
        pagina={lojas?.page ?? 1}
        limite={lojas?.limit ?? 10}
        total={lojas?.total ?? 0}
        carregando={carregando}
        erro={erro}
        onMudarPagina={mudarPagina}
        chave={(loja) => loja.id}
        busca={{
          onBuscar: (campos) =>
            aplicarFiltros({ nome: textoDaBusca(campos, 'nome'), condominio: textoDaBusca(campos, 'condominio') }),
          onLimpar: () => aplicarFiltros({}),
          campos: (
            <>
              <label className="grid gap-1 text-sm">
                Nome <Input name="nome" type="search" maxLength={120} />
              </label>
              <label className="grid gap-1 text-sm">
                Condomínio <Input name="condominio" type="search" maxLength={120} />
              </label>
            </>
          ),
        }}
        colunas={[
          { titulo: 'Nome', valor: (loja) => loja.nomeLoja },
          { titulo: 'Condomínio', valor: (loja) => loja.nomeCondominio ?? '-' },
          {
            titulo: 'Coordenadas',
            valor: (loja) => (loja.latitude === null ? '-' : `${loja.latitude}, ${loja.longitude}`),
          },
          {
            titulo: 'Ações',
            valor: (loja) => (
              <AcoesLinha
                desabilitado={salvando}
                onEditar={() => abrir({ tipo: 'editar', loja })}
                onExcluir={() => abrir({ tipo: 'excluir', loja })}
              />
            ),
          },
        ]}
      />
      {(acao?.tipo === 'criar' || acao?.tipo === 'editar') && (
        <FormLoja
          loja={acao.tipo === 'editar' ? acao.loja : undefined}
          enviando={salvando}
          erro={erroAcao}
          onSalvar={salvarLoja}
          onCancelar={() => setAcao(null)}
        />
      )}
      {acao?.tipo === 'excluir' && (
        <ConfirmDialog
          titulo="Excluir loja"
          mensagem={`Deseja excluir a loja "${acao.loja.nomeLoja}"?`}
          erro={erroAcao}
          enviando={salvando}
          onConfirmar={excluirLoja}
          onCancelar={() => setAcao(null)}
        />
      )}
    </div>
  );
}