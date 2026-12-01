import { useEffect, useState } from 'react';
import type { ListaPaginada, Paginacao } from '@/data/comum/paginacao.types';
import { mensagemDeErro } from '@/lib/api/erro';

export function usePaginaComercial<T, F extends object, R extends ListaPaginada<T> = ListaPaginada<T>>(
  listar: (params: F & Paginacao) => Promise<R>, iniciais: F,
) {
  const [params, setParams] = useState(() => ({ ...iniciais, page: 1, limit: 10 }));
  const [resposta, setResposta] = useState<{
    params: F & Paginacao; listar: typeof listar; dados: R | null; erro: string | null;
  } | null>(null);

  useEffect(() => {
    let atual = true;
    listar(params).then((dados) => {
      if (!atual) return;
      const ultima = Math.max(1, Math.ceil(dados.total / params.limit));
      if (params.page > ultima) setParams({ ...params, page: ultima });
      else setResposta({ params, listar, dados, erro: null });
    }).catch((falha) => {
      if (atual) setResposta({ params, listar, dados: null, erro: mensagemDeErro(falha) });
    });
    return () => { atual = false; };
  }, [listar, params]);

  const atual = resposta?.params === params && resposta.listar === listar ? resposta : null;
  const recarregar = () => setParams((p) => ({ ...p }));
  return {
    dados: atual?.dados ?? null,
    filtrar: (filtros: F) => setParams({ ...filtros, page: 1, limit: params.limit }),
    tabela: {
      linhas: atual?.dados?.data ?? [], total: atual?.dados?.total ?? 0,
      pagina: params.page, limite: params.limit, carregando: !atual, erro: atual?.erro ?? null,
      onMudarPagina: (page: number) => setParams((p) => ({ ...p, page })),
      onTentarNovamente: recarregar,
    },
    recarregar,
  };
}