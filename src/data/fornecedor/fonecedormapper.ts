import type { FiltrosFornecedor, SalvarFornecedor } from './fornecedor.types';
const texto = (form: FormData, nome: string) => String(form.get(nome) ?? '').trim();
export function paraSalvarFornecedor(form: FormData): SalvarFornecedor {
  const categorias = texto(form, 'categorias').split(',').map((c) => c.trim()).filter((c) => c !== '');
  return { razaoSocial: texto(form, 'razaoSocial'), cnpj: texto(form, 'cnpj').replace(/\D/g, ''), categorias: [...new Set(categorias)]};
}

export function paraFiltrosFornecedor(form: FormData): FiltrosFornecedor {
  return {razaoSocial: texto(form, 'razaoSocial') || undefined, cnpj: texto(form, 'cnpj').replace(/\D/g, '') || undefined, categoria: texto(form, 'categoria') || undefined};
}

export function formatarCnpj(cnpj: string) {
  return cnpj.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5');
}
