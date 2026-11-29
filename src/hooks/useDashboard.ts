import { useEffect, useState } from 'react';
import { mensagemDeErro } from '@/lib/api/erro';
import { dashboardService } from '@/services/dashboard/dashboard.service';
import type {
  FiltrosDashboard,
  ItemMaisVendido,
  ListaPaginada,
  ResumoVendas,
  VendasPorDia,
  VendasPorLoja,
} from '@/data/dashboard/dashboard.types';
const LIMITE_RANKING = 5;
const LIMITE_DIAS = 31;
export function useDashboard() {
  const [filtros, setFiltros] = useState<FiltrosDashboard>({});
  const [paginaMaisVendidos, setPaginaMaisVendidos] = useState(1);
  const [paginaLojas, setPaginaLojas] = useState(1);
  const [resumo, setResumo] = useState<ResumoVendas | null>(null);
  const [maisVendidos, setMaisVendidos] = useState<ListaPaginada<ItemMaisVendido> | null>(null);
  const [vendasPorLoja, setVendasPorLoja] = useState<ListaPaginada<VendasPorLoja> | null>(null);
  const [vendasPorDia, setVendasPorDia] = useState<ListaPaginada<VendasPorDia> | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  useEffect(() => {
    Promise.all([
      dashboardService.resumo(filtros),
      dashboardService.maisVendidos({ ...filtros, page: paginaMaisVendidos, limit: LIMITE_RANKING }),
      dashboardService.vendasPorLoja({ ...filtros, page: paginaLojas, limit: LIMITE_RANKING }),
      dashboardService.vendasPorDia({ ...filtros, page: 1, limit: LIMITE_DIAS }),
    ])
      .then(([resumo, maisVendidos, vendasPorLoja, vendasPorDia]) => {
        setErro(null);
        setResumo(resumo);
        setMaisVendidos(maisVendidos);
        setVendasPorLoja(vendasPorLoja);
        setVendasPorDia(vendasPorDia);
      })
      .catch((falha) => setErro(mensagemDeErro(falha)))
      .finally(() => setCarregando(false));
  }, [filtros, paginaMaisVendidos, paginaLojas]);
  function aplicarFiltros(novosFiltros: FiltrosDashboard) {
    setCarregando(true);
    setFiltros(novosFiltros);
    setPaginaMaisVendidos(1);
    setPaginaLojas(1);
  }
  function mudarPaginaMaisVendidos(pagina: number) {
    setCarregando(true);
    setPaginaMaisVendidos(pagina);
  }
  function mudarPaginaLojas(pagina: number) {
    setCarregando(true);
    setPaginaLojas(pagina);
  }
  return {
    filtros,
    aplicarFiltros,
    resumo,
    maisVendidos,
    vendasPorLoja,
    vendasPorDia,
    mudarPaginaMaisVendidos,
    mudarPaginaLojas,
    carregando,
    erro,
  };
}