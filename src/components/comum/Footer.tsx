interface FooterProps {
  materia: string;
  professor: string;
  integrantes: string[];
  linkFrontend: string;
  linkBackend: string;
}

const ano = new Date().getFullYear();

export function Footer({ materia, professor, integrantes, linkFrontend, linkBackend }: FooterProps) {
  return (
    <footer className="space-y-1 border-t px-6 py-3 text-center text-xs text-muted-foreground">
      <p>{materia} · Prof. {professor} · {ano}</p>
      <p>{integrantes.join(', ')}</p>
      <p>
        <a href={linkFrontend} target="_blank" rel="noreferrer" className="underline hover:text-foreground">
          GitHub do frontend
        </a>
        {' · '}
        <a href={linkBackend} target="_blank" rel="noreferrer" className="underline hover:text-foreground">
          GitHub do backend
        </a>
      </p>
    </footer>
  );
}
