import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function GET() {
  const rows = await sql`
    SELECT o.*,
      COALESCE(json_agg(p.*) FILTER (WHERE p.id IS NOT NULL), '[]') AS prendas
    FROM outfits o
    LEFT JOIN outfit_prendas op ON op.outfit_id = o.id
    LEFT JOIN prendas p ON p.id = op.prenda_id
    GROUP BY o.id
    ORDER BY o.fecha DESC
  `;
  return NextResponse.json(rows);
}

export async function POST(req: Request) {
  const { fecha, prenda_ids, notas } = await req.json();
  if (!fecha || !Array.isArray(prenda_ids) || prenda_ids.length === 0) {
    return NextResponse.json({ error: "fecha y prendas requeridas" }, { status: 400 });
  }

  const [outfit] = (await sql`
    INSERT INTO outfits (fecha, notas) VALUES (${fecha}, ${notas || null})
    ON CONFLICT (fecha) DO UPDATE SET notas = EXCLUDED.notas
    RETURNING id, fecha
  `) as { id: number; fecha: string }[];

  await sql`DELETE FROM outfit_prendas WHERE outfit_id = ${outfit.id}`;

  for (const pid of prenda_ids) {
    await sql`INSERT INTO outfit_prendas (outfit_id, prenda_id) VALUES (${outfit.id}, ${pid})`;
  }

  return NextResponse.json(outfit);
}
