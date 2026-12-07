import { Button } from '@/components/ui/button';

interface NavegacaoPaginaProps{
  pagina: number;
  totalPaginas: number;
  desabilitado?: boolean;
  onMudar: (pagina: number) => void;
}//para as paginação funcionar

export function NavegacaoPagina({ pagina, totalPaginas, desabilitado, onMudar }: NavegacaoPaginaProps){//pega da interface
  return (
    <nav aria-label="Paginação" className="flex items-center justify-center gap-3 text-sm">
      <Button variant="outline" disabled={desabilitado || pagina <= 1} onClick={() => onMudar(pagina - 1)}>
        Anterior
      </Button>
      <span>Página {pagina} de {Math.max(totalPaginas, 1)}</span>
      <Button variant="outline" disabled={desabilitado || pagina >= totalPaginas} onClick={() => onMudar(pagina + 1)}>
        Próxima
      </Button>
    </nav>
  );
}
