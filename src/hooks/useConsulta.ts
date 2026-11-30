import { useEffect, useState } from 'react';
import { mensagemDeErro } from '@/lib/api/erro';

interface Resposta<T> {
  consulta: () => Promise<T>;
  versao: number;
  dados: T | null;
  erro: string | null;
}

export function useConsulta<T>(buscar: () => Promise<T>, aoReceber?: (dados: T) => void) {
  const [resposta, setResposta] = useState<Resposta<T> | null>(null);
  const [versao, setVersao] = useState(0);

  useEffect(() => {
    let atual = true;
    buscar()
      .then((dados) => {
        if (!atual) return;
        setResposta({ consulta: buscar, versao, dados, erro: null });
        aoReceber?.(dados);
      })
      .catch((falha) => {
        if (atual) setResposta({ consulta: buscar, versao, dados: null, erro: mensagemDeErro(falha) });
      });
    return () => { atual = false; };
  }, [buscar, versao, aoReceber]);

  const atual = resposta?.consulta === buscar && resposta.versao === versao ? resposta : null;
  return { dados: atual?.dados ?? null, erro: atual?.erro ?? null, carregando: !atual, recarregar: () => setVersao((v) => v + 1) };
}
