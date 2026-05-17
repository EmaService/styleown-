import Link from "next/link";
import Image from "next/image";
import { sql, type Prenda } from "@/lib/db";

export const dynamic = "force-dynamic";

async function getPrendas(): Promise<Prenda[]> {
  try {
    const rows = (await sql`SELECT * FROM prendas ORDER BY created_at DESC`) as Prenda[];
    return rows;
  } catch {
    return [];
  }
}

export default async function ClosetPage() {
  const prendas = await getPrendas();

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="flex items-end justify-between border-b border-ink/10 pb-8 mb-12">
        <div>
          <p className="label mb-3">Capítulo I</p>
          <h1 className="editorial-headline text-5xl md:text-7xl">El Closet.</h1>
        </div>
        <Link href="/closet/new" className="btn">+ Pieza</Link>
      </div>

      {prendas.length === 0 ? (
        <div className="py-32 text-center">
          <p className="editorial-headline text-3xl italic text-muted mb-6">El guardarropa aguarda.</p>
          <Link href="/closet/new" className="btn">Añadir primera pieza</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {prendas.map((p) => (
            <article key={p.id} className="group">
              <div className="aspect-[3/4] relative bg-ink/5 overflow-hidden mb-3">
                <Image
                  src={p.foto_url}
                  alt={p.nombre}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <p className="label">{p.tipo}</p>
              <h3 className="editorial-headline text-lg mt-1">{p.nombre}</h3>
              {p.color && <p className="text-xs text-muted mt-1">{p.color}{p.marca ? ` · ${p.marca}` : ""}</p>}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
