import { useEffect, useState } from 'react';
import type { StatusPagamento } from '@/components/comum/StatusBadge';
import type { ItemCatalogo, LojaCatalogo } from '@/data/catalogo/catalogo.types';
import { paraLinhaPagamento } from '@/data/pagamento/pagamento.mapper';
import type {
  EditarPagamento, FiltrosPagamento, FormaPagamento, NovoPagamento, PagamentoDetalhe,
} from '@/data/pagamento/pagamento.types';
import { mensagemDeErro } from '@/lib/api/erro';
import { catalogoService } from '@/services/catalogo/catalogo.service';
import { pagamentoService } from '@/services/pagamento/pagamento.service';
import { useListaPaginada } from './useListaPaginada';
import { useOpcoesLojas } from './useOpcoesLojas';

export function usePagamentos() {
  const [filtros, setFiltros] = useState<FiltrosPagamento>({});
  const lista = useListaPaginada(pagamentoService.listar, filtros);
  const lojas = useOpcoesLojas();
  const [formas, setFormas] = useState<FormaPagamento[]>([]);

  const [novoAberto, setNovoAberto] = useState(false);
  const [lojasCatalogo, setLojasCatalogo] = useState<LojaCatalogo[]>([]);
  const [itensLoja, setItensLoja] = useState<ItemCatalogo[]>([]);
  const [detalhe, setDetalhe] = useState<PagamentoDetalhe | null>(null);
  const [editando, setEditando] = useState<PagamentoDetalhe | null>(null);
  const [excluirId, setExcluirId] = useState<string | null>(null);
  const [estornarId, setEstornarId] = useState<string | null>(null);

  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [aviso, setAviso] = useState('');

  useEffect(() => {
    pagamentoService
      .listarFormas()
      .then((resposta) => setFormas(resposta.data))
      .catch(() => setFormas([]));
  }, []);

  function filtrar(campos?: FormData) {
    const status = String(campos?.get('status') ?? '');
    const lojaId = Number(campos?.get('lojaId') ?? 0);
    const de = String(campos?.get('de') ?? '');
    const ate = String(campos?.get('ate') ?? '');
    setFiltros({
      status: status ? (status as StatusPagamento) : undefined,
      lojaId: lojaId || undefined,
      de: de || undefined,
      ate: ate || undefined,
    });
    lista.onMudarPagina(1);
  }

  function fecharTudo() {
    setNovoAberto(false);
    setDetalhe(null);
    setEditando(null);
    setExcluirId(null);
    setEstornarId(null);
    setErro(null);
  }

  async function executar(operacao: () => Promise<void>) {
    setEnviando(true);
    setErro(null);
    setAviso('');
    try {
      await operacao();
    } catch (falha) {
      setErro(mensagemDeErro(falha));
    } finally {
      setEnviando(false);
    }
  }

  function concluir(mensagem: string) {
    fecharTudo();
    setAviso(mensagem);
    lista.onTentarNovamente();
  }

  function abrirNovo() {
    fecharTudo();
    setItensLoja([]);
    setNovoAberto(true);
    catalogoService
      .listarLojas({ page: 1, limit: 100 })
      .then((resposta) => setLojasCatalogo(resposta.data))
      .catch(() => setLojasCatalogo([]));
  }

  function escolherLoja(lojaId: number) {
    setItensLoja([]);
    if (!lojaId) return;
    catalogoService
      .listarItens({ lojaId, disponiveis: true, page: 1, limit: 100 })
      .then((resposta) => setItensLoja(resposta.data))
      .catch(() => setItensLoja([]));
  }

  function pagar(dados: NovoPagamento) {
    return executar(async () => {
      const pagamento = await pagamentoService.criar(dados);
      concluir(pagamento.status === 'APROVADO' ? 'Pagamento aprovado.' : 'Pagamento recusado.');
    });
  }

  function ver(id: string) {
    fecharTudo();
    return executar(async () => setDetalhe(await pagamentoService.buscarPorId(id)));
  }

  function abrirEdicao(id: string) {
    fecharTudo();
    return executar(async () => setEditando(await pagamentoService.buscarPorId(id)));
  }

  function salvar(dados: EditarPagamento) {
    if (!editando) return;
    return executar(async () => {
      await pagamentoService.atualizar(editando.id, dados);
      concluir('Pagamento alterado.');
    });
  }

  function pedirExclusao(id: string) {
    fecharTudo();
    setAviso('');
    setExcluirId(id);
  }

  function excluir() {
    if (!excluirId) return;
    return executar(async () => {
      await pagamentoService.excluir(excluirId);
      concluir('Pagamento excluído.');
    });
  }

  function pedirEstorno(id: string) {
    fecharTudo();
    setAviso('');
    setEstornarId(id);
  }

  function estornar() {
    if (!estornarId) return;
    return executar(async () => {
      await pagamentoService.estornar(estornarId);
      concluir('Pagamento estornado.');
    });
  }

  return {
    lista: { ...lista, linhas: lista.linhas.map((p) => paraLinhaPagamento(p, lojas, formas)) },
    lojas, formas, filtrar,
    novoAberto, lojasCatalogo, itensLoja, detalhe, editando, excluirId, estornarId,
    enviando, erro, aviso,
    abrirNovo, escolherLoja, pagar, ver, abrirEdicao, salvar,
    pedirExclusao, excluir, pedirEstorno, estornar, fechar: fecharTudo,
  };
}
