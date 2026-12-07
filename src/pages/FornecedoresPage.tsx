import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/comum/ConfirmDialog';
import { NavegacaoPagina } from '@/components/comum/navegacaopagina';
import { FornecedorForm } from '@/components/fornecedor/FornecedorForm'';
import { FornecedorDetalhe } from '@/components/fornecedor/FornecedorDetalhe';
import { FornecedorFiltros } from '@/components/fornecedor/FornecedorFiltros';
import { FornecedorLista } from '@/components/fornecedor/FornecedorLista';
import type { Fornecedor, SalvarFornecedor } from '@/data/fornecedor/fornecedor.types';
import { useFornecedores } from '@/hooks/useFornecedores';

type Acao =
  | { tipo: 'criar' }
  | { tipo: 'ver'; fornecedor: Fornecedor }
  | { tipo: 'editar'; fornecedor: Fornecedor }
  | { tipo: 'excluir'; fornecedor: Fornecedor }
  | null;

export function FornecedoresPage(){
  const {
    aplicarFiltros, fornecedores, mudarPagina, carregando, erro,
    salvar, excluir, salvando, erroAcao, limparErroAcao,
  } = useFornecedores();
  const [acao, setAcao] = useState<Acao>(null);
  const [aviso, setAviso] = useState<string | null>(null);
  const bloqueado = salvando || acao !== null;

  function abrir(novaAcao: Acao){
    limparErroAcao();
    setAviso(null);
    setAcao(novaAcao);
  }

  async function aoSalvar(dados: SalvarFornecedor){
    const id = acao?.tipo === 'editar' ? acao.fornecedor.id : undefined;
    if (await salvar(dados, id)) {
      setAviso(id === undefined ? 'Fornecedor cadastrado com sucesso.' : 'Fornecedor atualizado com sucesso.');
      setAcao(null);
    }
  }

  async function aoExcluir() {
    if (acao?.tipo !== 'excluir') return;
    if (await excluir(acao.fornecedor.id)) {
      setAviso('Fornecedor excluído com sucesso.');
      setAcao(null);
    }
  }
  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-semibold">Fornecedores</h1>
        <Button onClick={() => abrir({ tipo: 'criar' })} disabled={bloqueado}>Novo fornecedor</Button>
      </header>
      {aviso && <p role="status" className="text-sm">{aviso}</p>}
      {!acao && erroAcao && <p role="alert" className="text-sm text-destructive">{erroAcao}</p>}
      {(acao?.tipo === 'criar' || acao?.tipo === 'editar') && (
        <FornecedorForm key={acao.tipo === 'editar' ? acao.fornecedor.id : 'novo'}
          inicial={acao.tipo === 'editar' ? acao.fornecedor : undefined}
          enviando={salvando} erro={erroAcao} onSalvar={aoSalvar} onCancelar={() => abrir(null)} />
      )}
      {acao?.tipo === 'ver' && (
        <FornecedorDetalhe fornecedor={acao.fornecedor}
          onEditar={() => abrir({ tipo: 'editar', fornecedor: acao.fornecedor })}
          onFechar={() => abrir(null)} />
      )}
      <FornecedorFiltros onFiltrar={aplicarFiltros} />
      <FornecedorLista fornecedores={fornecedores?.dados ?? []} carregando={carregando} erro={erro}
        desabilitado={bloqueado}
        onVer={(fornecedor) => abrir({ tipo: 'ver', fornecedor })}
        onEditar={(fornecedor) => abrir({ tipo: 'editar', fornecedor })}
        onExcluir={(fornecedor) => abrir({ tipo: 'excluir', fornecedor })} />
      {fornecedores && (
        <NavegacaoPagina pagina={fornecedores.pagina} totalPaginas={fornecedores.totalPaginas}
          desabilitado={carregando} onMudar={mudarPagina} />
      )}
      {acao?.tipo === 'excluir' && (
        <ConfirmDialog titulo="Excluir fornecedor"
        mensagem={'Deseja excluir o fornecedor “' + acao.fornecedor.razaoSocial + '”?'}
        erro={erroAcao} enviando={salvando} onConfirmar={aoExcluir} onCancelar={() => abrir(null)} />
      )}
    </div>
  );
}
