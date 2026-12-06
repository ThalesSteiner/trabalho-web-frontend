import { useEffect, useState } from 'react';
import type { StatusPagamento } from '@/components/comum/StatusBadge';
import { paraLinhaPagamento } from '@/data/pagamento/pagamento.mapper';
import type { FiltrosPagamento, FormaPagamento } from '@/data/pagamento/pagamento.types';
import { mensagemDeErro } from '@/lib/api/erro';
import { pagamentoService } from '@/services/pagamento/pagamento.service';
import { useListaPaginada } from './useListaPaginada';
import { useOpcoesLojas } from './useOpcoesLojas';

export function usePagamentos() {
  const [filtros, setFiltros] = useState<FiltrosPagamento>({});
  const lista = useListaPaginada(pagamentoService.listar, filtros);
  const lojas = useOpcoesLojas();
  const [formas, setFormas] = useState<FormaPagamento[]>([]);
  const [estornarId, setEstornarId] = useState<string | null>(null);
  const [ocupado, setOcupado] = useState(false);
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

  function pedirEstorno(id: string) {
    setAviso('');
    setErro(null);
    setEstornarId(id);
  }

  function cancelar() {
    setErro(null);
    setEstornarId(null);
  }

  async function estornar() {
    if (!estornarId) return;
    setOcupado(true);
    setErro(null);
    try {
      await pagamentoService.estornar(estornarId);
      setEstornarId(null);
      setAviso('Pagamento estornado.');
      lista.onTentarNovamente();
    } catch (falha) {
      setErro(mensagemDeErro(falha));
    } finally {
      setOcupado(false);
    }
  }

  return {
    lista: { ...lista, linhas: lista.linhas.map((p) => paraLinhaPagamento(p, lojas, formas)) },
    lojas, filtrar,
    estorno: { estornarId, ocupado, erro, aviso, pedirEstorno, cancelar, estornar },
  };
}
