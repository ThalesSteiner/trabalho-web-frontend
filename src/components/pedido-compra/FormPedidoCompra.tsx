import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { nomeDaOpcao, paraCriarPedidoCompra, paraEditarPedidoCompra } from '@/data/pedido-compra/pedido-compra.mapper';
import type { CriarPedidoCompra, EditarPedidoCompra, OpcaoPedidoCompra, OpcoesPedidoCompra, PedidoCompra } from '@/data/pedido-compra/pedido-compra.types';

interface FormPedidoCompraProps{
  inicial?: PedidoCompra;
  opcoes: OpcoesPedidoCompra;
  enviando: boolean;
  erro: string | null;
  onCriar: (dados: CriarPedidoCompra) => void;
  onEditar: (dados: EditarPedidoCompra) => void;
  onCancelar: () => void;
}

function Opcoes({ lista, vazio }: { lista: OpcaoPedidoCompra[]; vazio: string }) {
  return (
    <>
      <option value="">{vazio}</option>
      {lista.map((o) => <option key={o.id} value={o.id}>{o.nome}</option>)}
    </>
  );
}

export function FormPedidoCompra({ inicial, opcoes, enviando, erro, onCriar, onEditar, onCancelar }: FormPedidoCompraProps) {
  const campoSelect = 'h-8 rounded-lg border bg-background px-2';

  return (
    <form aria-label="Cadastro de pedido de compra" className="max-w-3xl space-y-4 rounded-xl border p-4"
      onSubmit={(e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        if (inicial) onEditar(paraEditarPedidoCompra(form));
        else onCriar(paraCriarPedidoCompra(form));
      }}>
      <h2 className="font-semibold">{inicial ? 'Editar pedido #' + inicial.id : 'Novo pedido'}</h2>
      {inicial && (
        <p className="text-sm text-muted-foreground">
          {nomeDaOpcao(opcoes.itens, inicial.itemId)} · {inicial.quantidade} un. · {nomeDaOpcao(opcoes.lojas, inicial.lojaId)}
        </p>
      )}
      <div className="grid gap-3 text-sm sm:grid-cols-2">
        {!inicial && (
          <>
            <div className="grid gap-1">
              <label htmlFor="pedido-loja">Loja</label>
              <select id="pedido-loja" name="lojaId" required className={campoSelect} defaultValue="">
                <Opcoes lista={opcoes.lojas} vazio="Selecione a loja" />
              </select>
            </div>
            <div className="grid gap-1">
              <label htmlFor="pedido-item">Item</label>
              <select id="pedido-item" name="itemId" required className={campoSelect} defaultValue="">
                <Opcoes lista={opcoes.itens} vazio="Selecione o item" />
              </select>
            </div>
          </>
        )}
        <div className="grid gap-1">
          <label htmlFor="pedido-fornecedor">Fornecedor</label>
          <select id="pedido-fornecedor" name="fornecedorId" required className={campoSelect}
            defaultValue={inicial?.fornecedorId ?? ''}>
            <Opcoes lista={opcoes.fornecedores} vazio="Selecione o fornecedor" />
          </select>
        </div>
        <label className="grid gap-1">Custo unitário (R$)
          <Input name="custoUnitario" type="number" required min="0.01" step="0.01" defaultValue={inicial?.custoUnitario} />
        </label>
        {!inicial && (
          <>
            <label className="grid gap-1">Quantidade
              <Input name="quantidade" type="number" required min="1" max="100000" step="1" />
            </label>
            <label className="grid gap-1">Lote
              <Input name="lote" required maxLength={60} />
            </label>
            <label className="grid gap-1">Validade (opcional)
              <Input name="dataValidade" type="date" />
            </label>
          </>
        )}
      </div>
      {erro && <p role="alert" className="text-sm text-destructive">{erro}</p>}
      <div className="flex gap-2">
        <Button type="submit" disabled={enviando}>{enviando ? 'Salvando...' : 'Salvar'}</Button>
        <Button type="button" variant="outline" disabled={enviando} onClick={onCancelar}>Cancelar</Button>
      </div>
    </form>
  );
}
