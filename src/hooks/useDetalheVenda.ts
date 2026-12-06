import { useState } from 'react';
import type { VendaDetalhe } from '@/data/venda/venda.types';
import { mensagemDeErro } from '@/lib/api/erro';
import { vendaService } from '@/services/venda/venda.service';

export function useDetalheVenda() {
  const [venda, setVenda] = useState<VendaDetalhe | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  async function abrir(id: number) {
    setVenda(null);
    setErro(null);
    setCarregando(true);
    try {
      setVenda(await vendaService.buscarPorId(id));
    } catch (falha) {
      setErro(mensagemDeErro(falha));
    } finally {
      setCarregando(false);
    }
  }

  function fechar() {
    setVenda(null);
    setErro(null);
  }

  return { venda, carregando, erro, abrir, fechar };
}
