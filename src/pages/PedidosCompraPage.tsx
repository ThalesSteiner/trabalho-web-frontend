import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { AcoesLinha } from '@/components/comum/AcoesLinha';
import { ConfirmDialog } from '@/components/comum/ConfirmDialog';
import { NavegacaoPagina } from '@/components/comum/NavegacaoPagina';
import { FormPedidoCompra } from '@/components/pedido-compra/FormPedidoCompra';
import { formatarData, formatarMoeda, nomeDaOpcao, paraFiltrosPedidoCompra, totalDoPedido } from '@/data/pedido-compra/pedido-compra.mapper';
import type { OpcaoPedidoCompra, PedidoCompra } from '@/data/pedido-compra/pedido-compra.types';
import { useOpcoesPedidoCompra } from '@/hooks/useOpcoesPedidoCompra';
import { usePedidosCompra } from '@/hooks/usePedidosCompra';

type Acao = | { tipo: 'criar' } | { tipo: 'editar'; pedido: PedidoCompra } | { tipo: 'excluir'; pedido: PedidoCompra } | null;
const campoSelect = 'h-8 rounded-lg border bg-background px-2';
function Opcoes({ lista, vazio }: { lista: OpcaoPedidoCompra[]; vazio: string }) {
  return (
    <>
      <option value="">{vazio}</option>
      {lista.map((o) => <option key={o.id} value={o.id}>{o.nome}</option>)}
    </>
  );
}
export function PedidosCompraPage() {
  const {
    aplicarFiltros, pedidos, mudarPagina, carregando, erro,
    criar, editar, excluir, salvando, erroAcao, limparErroAcao
  } = usePedidosCompra();
  const { opcoes, erroOpcoes } = useOpcoesPedidoCompra();
  const [acao, setAcao] = useState<Acao>(null);
  const bloqueado = salvando || acao !== null;

  function cancelar() {
    limparErroAcao();
    setAcao(null);
  }

  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-semibold">Pedidos de compra</h1>
        <Button onClick={() => setAcao({ tipo: 'criar' })} disabled={bloqueado}>Novo pedido</Button>
      </header>
      {erroOpcoes && <p role="alert" className="text-sm text-destructive">{erroOpcoes}</p>}
      {!acao && erroAcao && <p role="alert" className="text-sm text-destructive">{erroAcao}</p>}
      {(acao?.tipo === 'criar' || acao?.tipo === 'editar') && (
        <FormPedidoCompra inicial={acao.tipo === 'editar' ? acao.pedido : undefined} opcoes={opcoes}
          enviando={salvando} erro={erroAcao} onCancelar={cancelar}
          onCriar={async (dados) => { if (await criar(dados)) setAcao(null); }}
          onEditar={async (dados) => {
            if (acao.tipo === 'editar' && (await editar(acao.pedido.id, dados))) setAcao(null);
          }} />
      )}
      <form aria-label="Filtros de pedidos" className="flex flex-wrap items-end gap-3 text-sm"
        onSubmit={(e) => { e.preventDefault(); aplicarFiltros(paraFiltrosPedidoCompra(new FormData(e.currentTarget))); }}
        onReset={() => aplicarFiltros({})}>
        <div className="grid gap-1">
          <label htmlFor="filtro-loja">Loja</label>
          <select id="filtro-loja" name="lojaId" className={campoSelect}>
          <Opcoes lista={opcoes.lojas} vazio="Todas" />
          </select>
        </div>
        <div className="grid gap-1">
        <label htmlFor="filtro-item">Item</label>
        <select id="filtro-item" name="itemId" className={campoSelect}>
        <Opcoes lista={opcoes.itens} vazio="Todos" />
        </select>
        </div>
        <div className="grid gap-1">
          <label htmlFor="filtro-fornecedor">Fornecedor</label>
          <select id="filtro-fornecedor" name="fornecedorId" className={campoSelect}>
          <Opcoes lista={opcoes.fornecedores} vazio="Todos" />
          </select>
        </div>
        <label className="grid w-28 gap-1">Qtd. mín. <Input name="quantidadeMin" type="number" min="0" step="1" /></label>
        <label className="grid w-28 gap-1">Qtd. máx. <Input name="quantidadeMax" type="number" min="0" step="1" /></label>
        <Button type="submit">Buscar</Button>
        <Button type="reset" variant="outline">Limpar</Button>
      </form>
      {erro && <p role="alert" className="text-sm text-destructive">{erro}</p>}
      {carregando && <p role="status" className="text-sm">Carregando...</p>}
      {!carregando && !erro && pedidos?.dados.length === 0 && (<p role="status" className="text-sm">Nenhum pedido encontrado.</p>)}
      {!!pedidos?.dados.length && (
        <div className="overflow-x-auto rounded-xl border">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Lista de pedidos de compra</caption>
            <thead className="border-b bg-muted/50"><tr>
              <th className="p-3">ID</th>
              <th className="p-3">Recebimento</th>
              <th className="p-3">Loja</th>
              <th className="p-3">Item</th>
              <th className="p-3">Fornecedor</th>
              <th className="p-3">Qtd.</th>
              <th className="p-3">Custo unit.</th>
              <th className="p-3">Total</th>
              <th className="p-3">Ações</th>
              </tr></thead><tbody>
              {pedidos.dados.map((p) => (
                  <tr key={p.id} className="border-b last:border-0">
                  <td className="p-3">{p.id}</td>
                  <td className="p-3">{formatarData(p.dataRecebimento)}</td>
                  <td className="p-3">{nomeDaOpcao(opcoes.lojas, p.lojaId)}</td>
                  <td className="p-3">{nomeDaOpcao(opcoes.itens, p.itemId)}</td>
                  <td className="p-3">{nomeDaOpcao(opcoes.fornecedores, p.fornecedorId)}</td>
                  <td className="p-3">{p.quantidade}</td>
                  <td className="p-3">{formatarMoeda(p.custoUnitario)}</td>
                  <td className="p-3">{formatarMoeda(totalDoPedido(p))}</td>
                  <td className="p-3">
                    <AcoesLinha desabilitado={bloqueado}
                    onEditar={() => setAcao({ tipo: 'editar', pedido: p })}
                    onExcluir={() => setAcao({ tipo: 'excluir', pedido: p })} />
                  </td>
                </tr>
              ))}
            </tbody></table></div>
      )}
      {pedidos && (
        <NavegacaoPagina pagina={pedidos.pagina} totalPaginas={pedidos.totalPaginas}
          desabilitado={carregando} onMudar={mudarPagina} />
      )}
      {acao?.tipo === 'excluir' && (
        <ConfirmDialog titulo="Excluir pedido"
          mensagem={'Deseja excluir o pedido #' + acao.pedido.id + '? A quantidade recebida será retirada do estoque.'}
          erro={erroAcao} enviando={salvando}
          onConfirmar={async () => { if (await excluir(acao.pedido.id)) setAcao(null); }}
          onCancelar={cancelar} />
      )}
    </div>
  );
}
