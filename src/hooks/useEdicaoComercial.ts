import { useRef, useState } from 'react';
import { mensagemDeErro } from '@/lib/api/erro';

type Acao<T> = { tipo: 'novo' } | { tipo: 'editar' | 'excluir'; registro: T };

export function useEdicaoComercial<T>(aoConcluir: () => void) {
  const [acao, setAcao] = useState<Acao<T> | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);
  const ocupado = useRef(false);
  function abrir(proxima: Acao<T> | null) {
    if (ocupado.current) return;
    setErro(null);
    setAcao(proxima);
  }
  async function executar(operacao: () => Promise<unknown>) {
    if (ocupado.current) return;
    ocupado.current = true;
    setEnviando(true);
    setErro(null);
    try {
      await operacao();
      setAcao(null);
      aoConcluir();
    } catch (falha) {
      setErro(mensagemDeErro(falha));
    } finally {
      ocupado.current = false;
      setEnviando(false);
    }
  }
  return {
    acao, erro, enviando, executar, cancelar: () => abrir(null), novo: () => abrir({ tipo: 'novo' }),
    editar: (registro: T) => abrir({ tipo: 'editar', registro }),
    pedirExclusao: (registro: T) => abrir({ tipo: 'excluir', registro }),
  };
}