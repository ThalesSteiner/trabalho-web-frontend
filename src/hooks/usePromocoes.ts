import { useEffect, useState } from 'react';
import { numeroFiltro } from '@/data/comercial/referencias';
import { ehTipoPromocao, paraCriarPromocao, paraEditarPromocao } from '@/data/promocao/promocao.mapper';
import type { FiltrosPromocao, OpcaoTipo, Promocao } from '@/data/promocao/promocao.types';
import { mensagemDeErro } from '@/lib/api/erro';
import { promocaoService } from '@/services/promocao/promocao.service';
import { useEdicaoComercial } from './useEdicaoComercial';
import { usePaginaComercial } from './usePaginaComercial';

export function usePromocoes() {
  const lista = usePaginaComercial<Promocao, FiltrosPromocao>(promocaoService.listar, {});
  const edicao = useEdicaoComercial<Promocao>(lista.recarregar);
  const [versao, setVersao] = useState(0);
  const [opcoes, setOpcoes] = useState<{ versao: number; tipos: OpcaoTipo[]; erro: string | null } | null>(null);
  useEffect(() => {
    let atual = true;
    promocaoService.tipos({ page: 1, limit: 100 }).then(({ data }) => {
      if (atual) setOpcoes({ versao, tipos: data.filter((t) => ehTipoPromocao(t.id)), erro: null });
    }).catch((erro) => {
      if (atual) setOpcoes({ versao, tipos: [], erro: mensagemDeErro(erro) });
    });
    return () => { atual = false; };
  }, [versao]);
  const tipos = opcoes?.versao === versao ? opcoes : null;
  const { acao } = edicao;
  function buscar(f: FormData) {
    const tipo = String(f.get('tipoPromocaoId') ?? '');
    lista.filtrar({ itemId: numeroFiltro(f, 'itemId'), tipoPromocaoId: ehTipoPromocao(tipo) ? tipo : undefined });
  }
  function salvar(campos: Record<string, string>) {
    if (!acao || acao.tipo === 'excluir') return;
    return edicao.executar(() => acao.tipo === 'novo'
      ? promocaoService.criar(paraCriarPromocao(campos))
      : promocaoService.atualizar(acao.registro.id, paraEditarPromocao(campos)));
  }
  function excluir() {
    if (acao?.tipo === 'excluir') return edicao.executar(() => promocaoService.excluir(acao.registro.id));
  }
  return { lista, edicao, buscar, salvar, excluir, tipos, recarregarTipos: () => setVersao((v) => v + 1) };
}