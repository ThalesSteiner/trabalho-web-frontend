import { useState } from 'react';
import type { TipoPromocao } from '@/data/promocao/promocao.types';
import { ConsultasComerciais } from './ConsultasComerciais';
import { ConfirmDialog } from '@/components/comum/ConfirmDialog';
import { FormPromocao } from '@/components/promocao/FormPromocao';
import { TabelaPromocoes } from '@/components/promocao/TabelaPromocoes';
import { Button } from '@/components/ui/button';
import { useOpcoesItens } from '@/hooks/useOpcoesItens';
import { usePromocoes } from '@/hooks/usePromocoes';

export function PromocoesPage() {
  const [janela, setJanela] = useState<'guia' | number | null>(null);
  const [buscaGuia, setBuscaGuia] = useState<{ tipo?: TipoPromocao; versao: number }>({ versao: 0 });
  const itens = useOpcoesItens();
  const { lista, edicao, buscar, salvar, excluir, tipos, recarregarTipos } = usePromocoes();
  const { acao, erro, enviando, cancelar } = edicao;
  const opcoes = tipos?.tipos ?? [];

  function mostrarTipo(tipo?: TipoPromocao) {
    setBuscaGuia((anterior) => ({ tipo, versao: anterior.versao + 1 }));
    lista.filtrar(tipo ? { tipoPromocaoId: tipo } : {});
    setJanela(null);
  }
  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">Promoções</h1>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" disabled={!opcoes.length} onClick={() => setJanela('guia')}>Guia de tipos</Button>
          <Button disabled={!opcoes.length} onClick={edicao.novo}>Nova promoção</Button>
        </div>
      </header>
      {!tipos && <p role="status">Carregando tipos de promoção...</p>}
      {tipos && !opcoes.length && <div role="alert" className="flex items-center gap-2 text-sm">
        {tipos.erro ?? 'Não há tipos disponíveis para cadastro.'}
        <Button variant="outline" onClick={recarregarTipos}>Recarregar tipos</Button>
      </div>}
      <TabelaPromocoes key={buscaGuia.versao} tipoInicial={buscaGuia.tipo} tabela={lista.tabela} itens={itens} tipos={opcoes}
        podeEditar={!!opcoes.length} onBuscar={buscar} onLimpar={() => mostrarTipo()} onDetalhes={setJanela}
        onEditar={edicao.editar} onExcluir={edicao.pedirExclusao} />
      {janela === 'guia' && <ConsultasComerciais consulta={{ tipo: 'guia', tipos: opcoes, onVerTipo: mostrarTipo }}
        onFechar={() => setJanela(null)} />}
      {typeof janela === 'number' && <ConsultasComerciais consulta={{ tipo: 'promocao', id: janela, itens, tipos: opcoes }}
        onFechar={() => setJanela(null)} />}
      {acao && acao.tipo !== 'excluir' && <FormPromocao registro={acao.tipo === 'editar' ? acao.registro : null}
        itens={itens} tipos={opcoes} onCancelar={cancelar} onSalvar={salvar} erro={erro} enviando={enviando} />}
      {acao?.tipo === 'excluir' && <ConfirmDialog titulo="Excluir promoção" mensagem={'Excluir a promoção “' + acao.registro.nome + '”?'}
        erro={erro} enviando={enviando} onCancelar={cancelar} onConfirmar={excluir} />}
    </div>
  );
}