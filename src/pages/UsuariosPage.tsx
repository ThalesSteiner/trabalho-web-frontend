import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { AcoesLinha } from '@/components/comum/AcoesLinha';
import { ConfirmDialog } from '@/components/comum/ConfirmDialog';
import { DataTable } from '@/components/comum/DataTable';
import { FormUsuario } from '@/components/usuario/FormUsuario';
import { rotulosPerfil } from '@/data/usuario/usuario.mapper';
import { useUsuarios } from '@/hooks/useUsuarios';

export function UsuariosPage() {
  const { lista, cadastro, lojas, filtrar } = useUsuarios();
  const { acao, ocupado, erro } = cadastro;
  const bloqueado = ocupado || acao !== null;

  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-semibold">Usuários</h1>
        <Button onClick={cadastro.novo} disabled={bloqueado}>Novo usuário</Button>
      </header>
      {cadastro.aviso && <p role="status" className="text-sm">{cadastro.aviso}</p>}
      {!acao && erro && <p role="alert" className="text-sm text-destructive">{erro}</p>}
      {(acao?.tipo === 'criar' || acao?.tipo === 'editar') && (
        <FormUsuario inicial={acao.tipo === 'editar' ? acao.item : undefined} lojas={lojas} enviando={ocupado}
          erro={erro} onSalvar={cadastro.salvar} onCancelar={cadastro.cancelar} />
      )}
      <DataTable {...lista} titulo="Lista de usuários" chave={(u) => u.id}
        busca={{ onBuscar: filtrar, onLimpar: () => filtrar(), campos: <>
          <label className="grid gap-1 text-sm">Nome <Input name="nome" type="search" maxLength={120} placeholder="Ex.: Ana" /></label>
          <label className="grid gap-1 text-sm">E-mail <Input name="email" type="search" maxLength={160} placeholder="Ex.: ana@mercado.com" /></label>
          <label className="grid gap-1 text-sm">Perfil
            <select name="perfil" className="h-8 rounded-lg border bg-background px-2">
              <option value="">Todos os perfis</option>
              {Object.entries(rotulosPerfil).map(([valor, rotulo]) => <option key={valor} value={valor}>{rotulo}</option>)}
            </select>
          </label>
        </> }}
        colunas={[
          { titulo: 'Nome', valor: (u) => u.nome },
          { titulo: 'E-mail', valor: (u) => u.email },
          { titulo: 'CPF', valor: (u) => u.cpf },
          { titulo: 'Perfil', valor: (u) => u.perfil },
          { titulo: 'Loja', valor: (u) => u.loja },
          { titulo: 'Cargo', valor: (u) => u.cargo },
          { titulo: 'Ações', valor: (u) => <AcoesLinha desabilitado={bloqueado}
            onEditar={() => cadastro.editar(u.id)} onExcluir={() => cadastro.pedirExclusao(u.id, u.nome)} /> },
        ]} />
      {acao?.tipo === 'excluir' && (
        <ConfirmDialog titulo="Excluir usuário" mensagem={'Deseja excluir o usuário “' + acao.nome + '”?'}
          erro={erro} enviando={ocupado} onConfirmar={cadastro.excluir} onCancelar={cadastro.cancelar} />
      )}
    </div>
  );
}
