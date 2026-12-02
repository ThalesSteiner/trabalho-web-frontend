import { ConfirmDialog } from '@/components/comum/ConfirmDialog';
import { FormPromocao } from '@/components/promocao/FormPromocao';
import { TabelaPromocoes } from '@/components/promocao/TabelaPromocoes';
import { Button } from '@/components/ui/button';
import { useOpcoesItens } from '@/hooks/useOpcoesItens';
import { usePromocoes } from '@/hooks/usePromocoes';

export function PromocoesPage() {
  const itens = useOpcoesItens();
  const { lista, edicao, buscar, salvar, excluir, tipos, recarregarTipos } = usePromocoes();
  const { acao, erro, enviando, cancelar } = edicao;
  const opcoes = tipos?.tipos ?? [];
  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">Promoções</h1>
        <Button disabled={!opcoes.length} onClick={edicao.novo}>Nova promoção</Button>
      </header>
      {!tipos && <p role="status">Carregando tipos de promoção...</p>}
      {tipos && !opcoes.length && <div role="alert" className="flex items-center gap-2 text-sm">
        {tipos.erro ?? 'Não há tipos disponíveis para cadastro.'}
        <Button variant="outline" onClick={recarregarTipos}>Recarregar tipos</Button>
      </div>}
      <TabelaPromocoes tabela={lista.tabela} itens={itens} tipos={opcoes} podeEditar={!!opcoes.length}
        onBuscar={buscar} onLimpar={() => lista.filtrar({})} onEditar={edicao.editar} onExcluir={edicao.pedirExclusao} />
      {acao && acao.tipo !== 'excluir' && <FormPromocao registro={acao.tipo === 'editar' ? acao.registro : null}
        itens={itens} tipos={opcoes} onCancelar={cancelar} onSalvar={salvar} erro={erro} enviando={enviando} />}
      {acao?.tipo === 'excluir' && <ConfirmDialog titulo="Excluir promoção" mensagem={'Excluir a promoção “' + acao.registro.nome + '”?'}
        erro={erro} enviando={enviando} onCancelar={cancelar} onConfirmar={excluir} />}
    </div>
  );
}
