import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function GET() {
  const rows = await sql`SELECT * FROM prendas ORDER BY created_at DESC`;
  return NextResponse.json(rows);
}

export async function POST(req: Request) {
  const body = await req.json();
  const { nombre, tipo, color, marca, estilo, foto_url, notas } = body;
  if (!nombre || !tipo || !foto_url) {
    return NextResponse.json({ error: "nombre, tipo y foto requeridos" }, { status: 400 });
  }
  const [row] = (await sql`
    INSERT INTO prendas (nombre, tipo, color, marca, estilo, foto_url, notas)
    VALUES (${nombre}, ${tipo}, ${color || null}, ${marca || null}, ${estilo || null}, ${foto_url}, ${notas || null})
    RETURNING *
  `) as Record<string, unknown>[];
  return NextResponse.json(row);
}
