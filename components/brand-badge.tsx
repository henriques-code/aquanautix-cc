// Espera um SVG oficial em /public/brands/<slug>.svg (prompt master §19/§06).
// Sem logo importado ainda: mostra as iniciais num quadrado neutro,
// claramente um placeholder — nunca um ícone genérico a fingir ser a marca.
export function BrandBadge({ slug, name }: { slug: string; name: string }) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <span
      className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-dashed border-border bg-surface-2 text-[11px] font-mono-ui font-semibold text-muted shrink-0"
      title={`${name} — logo oficial por adicionar em /public/brands/${slug}.svg`}
    >
      {initials}
    </span>
  );
}
