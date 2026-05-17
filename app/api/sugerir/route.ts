import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function GET() {
  const rows = await sql`
    SELECT p.*,
      MAX(o.fecha) AS ultima_vez,
      COUNT(o.id) AS veces_usada
    FROM prendas p
    LEFT JOIN outfit_prendas op ON op.prenda_id = p.id
    LEFT JOIN outfits o ON o.id = op.outfit_id
    GROUP BY p.id
    ORDER BY ultima_vez ASC NULLS FIRST, veces_usada ASC
  `;
  return NextResponse.json(rows);
}
