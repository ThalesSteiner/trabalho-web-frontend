import { useState } from 'react';
import { mensagemDeErro } from '@/lib/api/erro';
import { formatarMoeda } from '@/data/dashboard/dashboard.mapper';
import { estoqueService } from '@/services/estoque/estoque.service';
import type { BaixaEstoque, EntradaEstoque } from '@/data/estoque/estoque.types';
export function useOperacoesEstoque(aoConcluir: () => void) {
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [sucesso, setSucesso] = useState<string | null>(null);
  async function executar(operacao: () => Promise<string>) {
    setSalvando(true);
    setErro(null);
    setSucesso(null);
    try {
      setSucesso(await operacao());
      aoConcluir();
      return true;
    } catch (falha) {
      setErro(mensagemDeErro(falha));
      return false;
    } finally {
      setSalvando(false);
    }
  }
  function registrarEntrada(dados: EntradaEstoque) {
    return executar(async () => {
      await estoqueService.registrarEntrada(dados);
      return `Entrada de ${dados.quantidade} unidade(s) registrada.`;
    });
  }
  function registrarBaixa(dados: BaixaEstoque) {
    return executar(async () => {
      const resultado = await estoqueService.registrarBaixa(dados);
      return `Baixa registrada. Restam ${resultado.quantidadeRestante} unidade(s) desse item.`;
    });
  }
  function descartarVencidos(lojaId: number) {
    return executar(async () => {
      const resultado = await estoqueService.descartarVencidos(lojaId);
      if (resultado.quantidadeTotal === 0) return 'Nenhum lote vencido para descartar.';
      return `${resultado.quantidadeTotal} unidade(s) descartada(s), perda de ${formatarMoeda(resultado.perdaTotal)}.`;
    });
  }
  function limparMensagens() {
    setErro(null);
    setSucesso(null);
  }
  return { registrarEntrada, registrarBaixa, descartarVencidos, salvando, erro, sucesso, limparMensagens };
}