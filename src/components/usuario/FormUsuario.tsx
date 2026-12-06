import { FormModal } from '@/components/comum/FormModal';
import type { OpcaoLoja } from '@/components/filtros/FilterBar';
import { paraSalvarUsuario, paraValoresUsuario, rotulosPerfil } from '@/data/usuario/usuario.mapper';
import type { SalvarUsuario, UsuarioCadastro } from '@/data/usuario/usuario.types';

interface FormUsuarioProps {
  inicial?: UsuarioCadastro;
  lojas: OpcaoLoja[];
  enviando: boolean;
  erro: string | null;
  onSalvar: (dados: SalvarUsuario) => void;
  onCancelar: () => void;
}

const perfis = Object.entries(rotulosPerfil).map(([valor, rotulo]) => ({ valor, rotulo }));

export function FormUsuario({ inicial, lojas, enviando, erro, onSalvar, onCancelar }: FormUsuarioProps) {
  const ehFuncionario = (valores: Record<string, string>) => valores.perfil === 'FUNCIONARIO';

  return (
    <FormModal
      titulo={inicial ? 'Editar usuário' : 'Novo usuário'}
      registro={inicial ? 0 : 'novo'}
      campos={[
        { nome: 'nome', rotulo: 'Nome', tipo: 'text', obrigatorio: true, maxLength: 120 },
        { nome: 'email', rotulo: 'E-mail', tipo: 'email', obrigatorio: true, maxLength: 160 },
        {
          nome: 'cpf', rotulo: 'CPF', tipo: 'text', maxLength: 11, dica: 'Opcional. Só os 11 números.',
          validar: (v) => (v && !/^\d{11}$/.test(v) ? 'O CPF deve ter 11 números.' : undefined),
        },
        {
          nome: 'senha', rotulo: 'Senha', tipo: 'text', obrigatorio: !inicial,
          dica: inicial ? 'Deixe em branco para manter a senha atual.' : 'Mínimo de 8 caracteres.',
          validar: (v) => (v && v.length < 8 ? 'A senha deve ter pelo menos 8 caracteres.' : undefined),
        },
        { nome: 'perfil', rotulo: 'Perfil', tipo: 'select', obrigatorio: true, opcoes: perfis },
        {
          nome: 'lojaId', rotulo: 'Loja', tipo: 'select', obrigatorio: true, visivel: ehFuncionario,
          opcoes: lojas.map((l) => ({ valor: l.id, rotulo: l.nome })),
        },
        { nome: 'cargo', rotulo: 'Cargo', tipo: 'text', maxLength: 20, visivel: ehFuncionario, dica: 'Opcional. Ex.: GERENTE' },
      ]}
      iniciais={inicial ? paraValoresUsuario(inicial) : { perfil: 'CLIENTE' }}
      enviando={enviando}
      erro={erro}
      onSalvar={(valores) => onSalvar(paraSalvarUsuario(valores))}
      onCancelar={onCancelar}
    />
  );
}
