import { Button } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/comum/ConfirmDialog';
import { DataTable } from '@/components/comum/DataTable';
import { SeletorData } from '@/components/comum/SeletorData';
import { StatusBadge } from '@/components/comum/StatusBadge';
import { FormEditarPagamento } from '@/components/pagamento/FormEditarPagamento';
import { FormPagamento } from '@/components/pagamento/FormPagamento';
import { PagamentoDetalheCard } from '@/components/pagamento/PagamentoDetalheCard';
import { useAuth } from '@/hooks/useAuth';
import { usePagamentos } from '@/hooks/usePagamentos';

export function PagamentosPage() {
  const { usuario } = useAuth();
  const p = usePagamentos();
  const admin = usuario?.perfil === 'ADMIN';
  const cliente = usuario?.perfil === 'CLIENTE';
  const linhaDetalhe = p.lista.linhas.find((l) => l.id === p.detalhe?.id);
  const formAberto = p.novoAberto || p.editando !== null;
  const dialogoAberto = p.excluirId !== null || p.estornarId !== null;

  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-semibold">Pagamentos</h1>
        {cliente && <Button onClick={p.abrirNovo} disabled={p.novoAberto}>Novo pagamento</Button>}
      </header>
      {p.aviso && <p role="status" className="text-sm">{p.aviso}</p>}
      {!formAberto && !dialogoAberto && p.erro && <p role="alert" className="text-sm text-destructive">{p.erro}</p>}
      {p.novoAberto && (
        <FormPagamento lojas={p.lojasCatalogo} itens={p.itensLoja} formas={p.formas} enviando={p.enviando} erro={p.erro}
          onEscolherLoja={p.escolherLoja} onPagar={p.pagar} onCancelar={p.fechar} />
      )}
      {p.editando && (
        <FormEditarPagamento pagamento={p.editando} formas={p.formas} enviando={p.enviando} erro={p.erro}
          onSalvar={p.salvar} onCancelar={p.fechar} />
      )}
      {p.detalhe && (
        <PagamentoDetalheCard pagamento={p.detalhe} loja={linhaDetalhe?.loja ?? '-'} forma={linhaDetalhe?.forma ?? '-'}
          onFechar={p.fechar} />
      )}
      <DataTable {...p.lista} titulo="Lista de pagamentos" chave={(linha) => linha.id}
        busca={{ onBuscar: p.filtrar, onLimpar: () => p.filtrar(), campos: <>
          <label className="grid gap-1 text-sm">Status
            <select name="status" className="h-8 rounded-lg border bg-background px-2">
              <option value="">Todos</option>
              <option value="PENDENTE">Pendente</option>
              <option value="APROVADO">Aprovado</option>
              <option value="RECUSADO">Recusado</option>
              <option value="ESTORNADO">Estornado</option>
            </select>
          </label>
          <label className="grid gap-1 text-sm">Loja
            <select name="lojaId" className="h-8 rounded-lg border bg-background px-2">
              <option value="">Todas</option>
              {p.lojas.map((l) => <option key={l.id} value={l.id}>{l.nome}</option>)}
            </select>
          </label>
          <div className="grid gap-1 text-sm">De <SeletorData nome="de" /></div>
          <div className="grid gap-1 text-sm">Até <SeletorData nome="ate" /></div>
        </> }}
        colunas={[
          { titulo: 'Data', valor: (linha) => linha.data },
          { titulo: 'Loja', valor: (linha) => linha.loja },
          { titulo: 'Forma', valor: (linha) => linha.forma },
          { titulo: 'Valor', valor: (linha) => linha.valor },
          { titulo: 'Status', valor: (linha) => <StatusBadge tipo="pagamento" status={linha.status} /> },
          { titulo: 'Motivo', valor: (linha) => linha.motivo },
          { titulo: 'Ações', valor: (linha) => (
            <div className="flex gap-1">
              <Button variant="outline" size="sm" disabled={p.enviando} onClick={() => p.ver(linha.id)}>Ver</Button>
              {admin && (
                <Button variant="outline" size="sm" disabled={p.enviando} onClick={() => p.abrirEdicao(linha.id)}>Editar</Button>
              )}
              {admin && (
                <Button variant="outline" size="sm" disabled={p.enviando} onClick={() => p.pedirExclusao(linha.id)}>Excluir</Button>
              )}
              {admin && linha.status === 'APROVADO' && (
                <Button variant="outline" size="sm" disabled={p.enviando} onClick={() => p.pedirEstorno(linha.id)}>Estornar</Button>
              )}
            </div>
          ) },
        ]} />
      {p.estornarId && (
        <ConfirmDialog titulo="Estornar pagamento" mensagem="Deseja estornar este pagamento? A venda é desfeita e o estoque volta."
          erro={p.erro} enviando={p.enviando} onConfirmar={p.estornar} onCancelar={p.fechar} />
      )}
      {p.excluirId && (
        <ConfirmDialog titulo="Excluir pagamento" mensagem="Deseja excluir este pagamento? A venda e a nota fiscal dele também são apagadas."
          erro={p.erro} enviando={p.enviando} onConfirmar={p.excluir} onCancelar={p.fechar} />
      )}
    </div>
  );
}
