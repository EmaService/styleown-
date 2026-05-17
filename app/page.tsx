import Link from "next/link";
import { sql } from "@/lib/db";

export const dynamic = "force-dynamic";

async function getStats() {
  try {
    const [prendas] = (await sql`SELECT COUNT(*)::int AS c FROM prendas`) as { c: number }[];
    const [outfits] = (await sql`SELECT COUNT(*)::int AS c FROM outfits`) as { c: number }[];
    const last = (await sql`
      SELECT o.fecha, COALESCE(json_agg(p.*) FILTER (WHERE p.id IS NOT NULL), '[]') AS prendas
      FROM outfits o
      LEFT JOIN outfit_prendas op ON op.outfit_id = o.id
      LEFT JOIN prendas p ON p.id = op.prenda_id
      GROUP BY o.id
      ORDER BY o.fecha DESC
      LIMIT 1
    `) as { fecha: string; prendas: { foto_url: string; nombre: string }[] }[];
    return { prendas: prendas?.c ?? 0, outfits: outfits?.c ?? 0, last: last[0] ?? null };
  } catch {
    return { prendas: 0, outfits: 0, last: null };
  }
}

export default async function Home() {
  const stats = await getStats();

  return (
    <div className="max-w-6xl mx-auto px-6">
      <section className="py-20 md:py-32 border-b border-ink/10">
        <p className="label mb-8">Vol. I — N° 01</p>
        <h1 className="editorial-headline text-6xl md:text-8xl lg:text-9xl mb-10">
          The Daily<br />
          <em className="italic">Look</em> Book.
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-ink/70 mb-10">
          Documenta tu guardarropa. Registra cada combinación. Demuestra,
          con elegancia, que <em>nunca</em> es la misma camisa.
        </p>
        <div className="flex gap-4 flex-wrap">
          <Link href="/outfit/new" className="btn">Registrar Outfit</Link>
          <Link href="/closet" className="btn btn-outline">Ver Closet</Link>
        </div>
      </section>

      <section className="py-16 grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-ink/10">
        <div>
          <p className="label mb-3">Piezas</p>
          <p className="editorial-headline text-7xl">{stats.prendas}</p>
          <p className="text-sm text-muted mt-2">en tu guardarropa</p>
        </div>
        <div>
          <p className="label mb-3">Outfits</p>
          <p className="editorial-headline text-7xl">{stats.outfits}</p>
          <p className="text-sm text-muted mt-2">documentados</p>
        </div>
        <div>
          <p className="label mb-3">Último registro</p>
          <p className="editorial-headline text-3xl mt-3">
            {stats.last?.fecha ? new Date(stats.last.fecha).toLocaleDateString("es-MX", { day: "2-digit", month: "long", year: "numeric" }) : "—"}
          </p>
          <p className="text-sm text-muted mt-2">{stats.last?.prendas?.length ?? 0} piezas</p>
        </div>
      </section>

      <section className="py-20 grid grid-cols-1 md:grid-cols-3 gap-8">
        <Link href="/closet/new" className="group">
          <div className="aspect-[4/5] bg-ink/5 mb-4 flex items-center justify-center">
            <span className="editorial-headline text-5xl">+</span>
          </div>
          <p className="label">01 — Capítulo uno</p>
          <h3 className="editorial-headline text-2xl mt-2">Añadir pieza</h3>
        </Link>
        <Link href="/historial" className="group">
          <div className="aspect-[4/5] bg-ink/5 mb-4 flex items-center justify-center">
            <span className="editorial-headline text-5xl italic">§</span>
          </div>
          <p className="label">02 — Crónica</p>
          <h3 className="editorial-headline text-2xl mt-2">Historial</h3>
        </Link>
        <Link href="/sugerir" className="group">
          <div className="aspect-[4/5] bg-ink/5 mb-4 flex items-center justify-center">
            <span className="editorial-headline text-5xl">✦</span>
          </div>
          <p className="label">03 — Curaduría</p>
          <h3 className="editorial-headline text-2xl mt-2">Sugerir combinación</h3>
        </Link>
      </section>
    </div>
  );
}
