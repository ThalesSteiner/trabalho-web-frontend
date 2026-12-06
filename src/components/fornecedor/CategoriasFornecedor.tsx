export function CategoriasFornecedor({ categorias }: { categorias: string[] }){
  return (
    <ul aria-label="Categorias" className="flex flex-wrap gap-1.5">
      {categorias.map((categoria) => (
        <li key={categoria} className="rounded-full border px-2 py-0.5 text-xs">{categoria}</li>
      ))}
    </ul>
  );
}
