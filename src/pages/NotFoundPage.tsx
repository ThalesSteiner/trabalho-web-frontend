import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-2">
      <h1 className="text-2xl font-semibold">Página não encontrada</h1>
      <Link to="/" className="text-sm underline">
        Voltar ao início
      </Link>
    </div>
  );
}
