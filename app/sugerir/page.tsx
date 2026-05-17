import { sql, type Prenda } from "@/lib/db";

export const dynamic = "force-dynamic";

type PrendaStat = Prenda & { ultima_vez: string | null; veces_usada: number };

async function getData(): Promise<PrendaStat[]> {
  try {
    const rows = (await sql`
      SELECT p.*,
        MAX(o.fecha)::text AS ultima_vez,
        COUNT(o.id)::int AS veces_usada
      FROM prendas p
      LEFT JOIN outfit_prendas op ON op.prenda_id = p.id
      LEFT JOIN outfits o ON o.id = op.outfit_id
      GROUP BY p.id
      ORDER BY ultima_vez ASC NULLS FIRST, veces_usada ASC
    `) as PrendaStat[];
    return rows;
  } catch {
    return [];
  }
}

function daysAgo(date: string | null): string {
  if (!date) return "Nunca usada";
  const d = Math.floor((Date.now() - new Date(date).getTime()) / 86400000);
  if (d === 0) return "Hoy";
  if (d === 1) return "Ayer";
  return `Hace ${d} días`;
}

export default async function Sugerir() {
  const all = await getData();
  const olvidadas = all.filter((p) => !p.ultima_vez).slice(0, 6);
  const descansadas = all.filter((p) => p.ultima_vez).slice(0, 8);

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <p className="label mb-3">Curaduría</p>
      <h1 className="editorial-headline text-5xl md:text-7xl mb-4">Rota tu estilo.</h1>
      <p className="text-lg text-ink/60 mb-16 max-w-2xl">
        Piezas que llevan tiempo sin protagonismo. La elegancia está en la variación.
      </p>

      {olvidadas.length > 0 && (
        <section className="mb-20">
          <p className="label mb-6">Sin estrenar</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {olvidadas.map((p) => (
              <div key={p.id}>
                <div className="aspect-[3/4] relative bg-ink/5 overflow-hidden mb-2">
                  <img src={p.foto_url} alt={p.nombre} className="absolute inset-0 w-full h-full object-cover" />
                </div>
                <p className="text-xs">{p.nombre}</p>
                <p className="text-[10px] uppercase tracking-wider text-accent">Nunca usada</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section>
        <p className="label mb-6">Descansadas — listas para regresar</p>
        {descansadas.length === 0 ? (
          <p className="editorial-headline text-2xl italic text-muted">Aún no hay historial suficiente.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {descansadas.map((p) => (
              <article key={p.id}>
                <div className="aspect-[3/4] relative bg-ink/5 overflow-hidden mb-3">
                  <img src={p.foto_url} alt={p.nombre} className="absolute inset-0 w-full h-full object-cover" />
                </div>
                <p className="label">{p.tipo}</p>
                <h3 className="editorial-headline text-lg mt-1">{p.nombre}</h3>
                <p className="text-xs text-muted mt-1">{daysAgo(p.ultima_vez)} · {p.veces_usada}×</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
