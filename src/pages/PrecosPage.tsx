import { useState } from 'react';
import { ConsultasComerciais } from './ConsultasComerciais';
import { ConfirmDialog } from '@/components/comum/ConfirmDialog';
import { FormPreco } from '@/components/preco/FormPreco';
import { TabelaPrecos } from '@/components/preco/TabelaPrecos';
import { Button } from '@/components/ui/button';
import { nomeItem } from '@/data/comercial/referencias';
import { useAuth } from '@/hooks/useAuth';
import { useOpcoesItens } from '@/hooks/useOpcoesItens';
import { useOpcoesLojas } from '@/hooks/useOpcoesLojas';
import { usePrecos } from '@/hooks/usePrecos';

export function PrecosPage() {
  const [detalheId, setDetalheId] = useState<number | null>(null);
  const { usuario } = useAuth();
  const admin = usuario?.perfil === 'ADMIN';
  const itens = useOpcoesItens();
  const lojas = useOpcoesLojas();
  const { lista, edicao, buscar, salvar, excluir } = usePrecos();
  const { acao, erro, enviando, cancelar } = edicao;
  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">Preços</h1>
        {admin && <Button onClick={edicao.novo}>Novo preço</Button>}
      </header>
      <TabelaPrecos tabela={lista.tabela} itens={itens} lojas={lojas} onBuscar={buscar} onLimpar={() => lista.filtrar({})}
        onDetalhes={setDetalheId} onEditar={admin ? edicao.editar : undefined} onExcluir={admin ? edicao.pedirExclusao : undefined} />
      {detalheId !== null && <ConsultasComerciais consulta={{ tipo: 'preco', id: detalheId, itens, lojas }} onFechar={() => setDetalheId(null)} />}
      {admin && acao && acao.tipo !== 'excluir' && <FormPreco registro={acao.tipo === 'editar' ? acao.registro : null}
        itens={itens} lojas={lojas} onCancelar={cancelar} onSalvar={salvar} erro={erro} enviando={enviando} />}
      {admin && acao?.tipo === 'excluir' && <ConfirmDialog titulo="Excluir preço"
        mensagem={'Excluir este preço de ' + nomeItem(acao.registro.itemId, itens) + '?'}
        erro={erro} enviando={enviando} onCancelar={cancelar} onConfirmar={excluir} />}
    </div>
  );
}