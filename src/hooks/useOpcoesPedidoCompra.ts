import { useEffect, useState } from 'react';
import { mensagemDeErro } from '@/lib/api/erro';
import { lojaService } from '@/services/loja/loja.service';
import { itemService } from '@/services/item/item.service';
import { fornecedorService } from '@/services/fornecedor/fornecedor.service';
import type { OpcoesPedidoCompra } from '@/data/pedido-compra/pedido-compra.types';

const LIMITE = 10;

export function useOpcoesPedidoCompra(){
  const [opcoes, setOpcoes] = useState<OpcoesPedidoCompra>({ lojas: [], itens: [], fornecedores: [] });
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      lojaService.listar({ page: 1, limit: LIMITE }),
      itemService.listar({ page: 1, limit: LIMITE }),
      fornecedorService.listar({ page: 1, limit: LIMITE }),
    ]).then(([lojas, itens, fornecedores]) =>
        setOpcoes({
        lojas: lojas.data.map((l) => ({ id: l.id, nome: l.nomeLoja })),
        itens: itens.data.map((i) => ({ id: i.id, nome: i.nome })),
        fornecedores: fornecedores.dados.map((f) => ({ id: f.id, nome: f.razaoSocial })),
        })).catch((falha) => setErro(mensagemDeErro(falha)));
  }, 
  []);
  return { opcoes, erroOpcoes: erro };
}
