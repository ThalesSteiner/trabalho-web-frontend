import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ConfirmDialog } from '@/components/comum/ConfirmDialog';
import { DataTable } from '@/components/comum/DataTable';
import type { OpcaoLoja } from '@/components/filtros/FilterBar';
import { formatarDia } from '@/data/dashboard/dashboard.mapper';
import type { Item } from '@/data/item/item.types';
import type { useLotesEstoque } from '@/hooks/useLotesEstoque';
import type { useOperacoesEstoque } from '@/hooks/useOperacoesEstoque';
import { FormBaixa, FormEntrada } from './FormsEstoque';
import { ValidadeBadge } from './ValidadeBadge';
type Janela = 'entrada' | 'baixa' | 'descarte' | null;
interface GerenciarEstoqueProps {
  lista: ReturnType<typeof useLotesEstoque>;
  operacoes: ReturnType<typeof useOperacoesEstoque>;
  lojas: OpcaoLoja[];
  itens: Item[];
}
export function GerenciarEstoque({ lista, operacoes, lojas, itens }: GerenciarEstoqueProps) {
  const [janela, setJanela] = useState<Janela>(null);
  const lojaFiltrada = lojas.find((loja) => loja.id === lista.filtros.lojaId);
  function abrir(nova: Janela) {
    operacoes.limparMensagens();
    setJanela(nova);
  }
  async function concluir(operacao: Promise<boolean>) {
    if (await operacao) setJanela(null);
  }
  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-semibold">Estoque</h1>
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => abrir('entrada')} disabled={operacoes.salvando}>
            Registrar entrada
          </Button>
          <Button variant="outline" onClick={() => abrir('baixa')} disabled={operacoes.salvando}>
            Registrar baixa
          </Button>
          <Button
            variant="outline"
            onClick={() => abrir('descarte')}
            disabled={operacoes.salvando || !lojaFiltrada}
            title={lojaFiltrada ? undefined : 'Filtre uma loja para descartar os vencidos dela.'}
          >
            Descartar vencidos
          </Button>
        </div>
      </header>
      {operacoes.sucesso && <p className="text-sm text-muted-foreground">{operacoes.sucesso}</p>}
      <DataTable
        titulo="Lotes em estoque"
        linhas={lista.lotes?.data ?? []}
        pagina={lista.lotes?.page ?? 1}
        limite={lista.lotes?.limit ?? 10}
        total={lista.lotes?.total ?? 0}
        carregando={lista.carregando}
        erro={lista.erro}
        onMudarPagina={lista.mudarPagina}
        onTentarNovamente={lista.recarregar}
        chave={(lote) => `${lote.lojaId}-${lote.itemId}-${lote.lote}-${lote.dataReferencia}`}
        busca={{
          onBuscar: (campos) =>
            lista.aplicarFiltros({
              lojaId: Number(campos.get('lojaId')) || undefined,
              validadeAte: String(campos.get('validadeAte') ?? '') || undefined,
            }),
          onLimpar: () => lista.aplicarFiltros({}),
          campos: (
            <>
              <label className="grid gap-1 text-sm">
                Loja
                <select
                  name="lojaId"
                  className="h-8 min-w-48 rounded-lg border border-input bg-transparent px-2.5 text-sm"
                >
                  <option value="">Todas as lojas</option>
                  {lojas.map((loja) => (
                    <option key={loja.id} value={loja.id}>
                      {loja.nome}
                    </option>
                  ))}
                </select>
              </label>
              <label className="grid gap-1 text-sm">
                Vence até <Input name="validadeAte" type="date" />
              </label>
            </>
          ),
        }}
        colunas={[
          { titulo: 'Loja', valor: (lote) => lote.loja },
          { titulo: 'Item', valor: (lote) => lote.item },
          { titulo: 'Lote', valor: (lote) => lote.lote },
          { titulo: 'Quantidade', valor: (lote) => lote.quantidade },
          {
            titulo: 'Validade',
            valor: (lote) => (lote.dataValidade ? formatarDia(lote.dataValidade.slice(0, 10)) : '-'),
          },
          { titulo: 'Situação', valor: (lote) => <ValidadeBadge validade={lote.dataValidade} /> },
        ]}
      />
      {janela === 'entrada' && (
        <FormEntrada
          lojas={lojas}
          itens={itens}
          enviando={operacoes.salvando}
          erro={operacoes.erro}
          onSalvar={(dados) => concluir(operacoes.registrarEntrada(dados))}
          onCancelar={() => setJanela(null)}
        />
      )}
      {janela === 'baixa' && (
        <FormBaixa
          lojas={lojas}
          itens={itens}
          enviando={operacoes.salvando}
          erro={operacoes.erro}
          onSalvar={(dados) => concluir(operacoes.registrarBaixa(dados))}
          onCancelar={() => setJanela(null)}
        />
      )}
      {janela === 'descarte' && lojaFiltrada && (
        <ConfirmDialog
          titulo="Descartar lotes vencidos"
          mensagem={`Todos os lotes vencidos da loja "${lojaFiltrada.nome}" serão retirados do estoque e contados como perda.`}
          erro={operacoes.erro}
          enviando={operacoes.salvando}
          onConfirmar={() => concluir(operacoes.descartarVencidos(lojaFiltrada.id))}
          onCancelar={() => setJanela(null)}
        />
      )}
    </div>
  );
}