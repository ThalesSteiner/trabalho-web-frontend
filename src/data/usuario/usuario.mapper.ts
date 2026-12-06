import type { OpcaoLoja } from '@/components/filtros/FilterBar';
import type { ValoresForm } from '@/components/comum/FormBuilder';
import type { Perfil } from '@/data/auth/auth.types';
import type { SalvarUsuario, UsuarioCadastro } from './usuario.types';

export const rotulosPerfil: Record<Perfil, string> = {
  ADMIN: 'Administrador',
  FUNCIONARIO: 'Funcionário',
  CLIENTE: 'Cliente',
};

function formatarCpf(cpf: string | null) {
  if (!cpf) return '—';
  return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
}

export function paraLinhaUsuario(usuario: UsuarioCadastro, lojas: OpcaoLoja[]) {
  const loja = usuario.lojaId === null ? '—' : lojas.find((l) => l.id === usuario.lojaId)?.nome ?? 'Loja ' + usuario.lojaId;
  return {
    id: usuario.id,
    nome: usuario.nome,
    email: usuario.email,
    cpf: formatarCpf(usuario.cpf),
    perfil: rotulosPerfil[usuario.perfil],
    loja,
    cargo: usuario.cargo ?? '—',
  };
}

export function paraValoresUsuario(usuario: UsuarioCadastro): ValoresForm {
  return {
    nome: usuario.nome,
    email: usuario.email,
    cpf: usuario.cpf ?? '',
    perfil: usuario.perfil,
    senha: '',
    lojaId: usuario.lojaId === null ? '' : String(usuario.lojaId),
    cargo: usuario.cargo ?? '',
  };
}

export function paraSalvarUsuario(valores: ValoresForm): SalvarUsuario {
  const perfil = valores.perfil as Perfil;
  const funcionario = perfil === 'FUNCIONARIO';
  return {
    nome: valores.nome.trim(),
    email: valores.email.trim(),
    perfil,
    senha: valores.senha || undefined,
    cpf: valores.cpf.trim() || undefined,
    lojaId: funcionario && valores.lojaId ? Number(valores.lojaId) : undefined,
    cargo: funcionario ? valores.cargo.trim() || undefined : undefined,
  };
}
