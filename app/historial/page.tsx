import { sql, type Prenda } from "@/lib/db";

export const dynamic = "force-dynamic";

type OutfitRow = {
  id: number;
  fecha: string;
  notas: string | null;
  prendas: Prenda[];
};

async function getOutfits(): Promise<OutfitRow[]> {
  try {
    const rows = (await sql`
      SELECT o.id, o.fecha, o.notas,
        COALESCE(json_agg(p.*) FILTER (WHERE p.id IS NOT NULL), '[]') AS prendas
      FROM outfits o
      LEFT JOIN outfit_prendas op ON op.outfit_id = o.id
      LEFT JOIN prendas p ON p.id = op.prenda_id
      GROUP BY o.id
      ORDER BY o.fecha DESC
    `) as OutfitRow[];
    return rows;
  } catch {
    return [];
  }
}

export default async function Historial() {
  const outfits = await getOutfits();

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <p className="label mb-3">Crónica</p>
      <h1 className="editorial-headline text-5xl md:text-7xl mb-12 border-b border-ink/10 pb-8">El Historial.</h1>

      {outfits.length === 0 ? (
        <p className="editorial-headline text-3xl italic text-muted py-20 text-center">Sin entradas aún.</p>
      ) : (
        <div className="space-y-20">
          {outfits.map((o, i) => {
            const d = new Date(o.fecha);
            return (
              <article key={o.id} className="grid md:grid-cols-12 gap-8 border-b border-ink/10 pb-20 last:border-0">
                <div className="md:col-span-3">
                  <p className="label">Entrada N° {String(outfits.length - i).padStart(3, "0")}</p>
                  <p className="editorial-headline text-6xl mt-3">{String(d.getDate()).padStart(2, "0")}</p>
                  <p className="editorial-headline italic text-2xl">
                    {d.toLocaleDateString("es-MX", { month: "long" })}
                  </p>
                  <p className="text-sm text-muted mt-1">{d.getFullYear()}</p>
                  {o.notas && <p className="text-sm mt-4 italic">"{o.notas}"</p>}
                </div>
                <div className="md:col-span-9 grid grid-cols-3 md:grid-cols-5 gap-3">
                  {o.prendas.map((p) => (
                    <div key={p.id}>
                      <div className="aspect-[3/4] relative bg-ink/5 overflow-hidden">
                        <img src={p.foto_url} alt={p.nombre} className="absolute inset-0 w-full h-full object-cover" />
                      </div>
                      <p className="text-[10px] uppercase tracking-wider mt-2 text-muted">{p.tipo}</p>
                      <p className="text-xs">{p.nombre}</p>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
