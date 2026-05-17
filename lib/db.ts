import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

let _sql: NeonQueryFunction<false, false> | null = null;

function getSql(): NeonQueryFunction<false, false> {
  if (_sql) return _sql;
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  _sql = neon(url);
  return _sql;
}

export const sql: NeonQueryFunction<false, false> = ((strings: TemplateStringsArray, ...values: unknown[]) => {
  return getSql()(strings, ...values);
}) as NeonQueryFunction<false, false>;

export type Prenda = {
  id: number;
  nombre: string;
  tipo: string;
  color: string | null;
  marca: string | null;
  estilo: string | null;
  foto_url: string;
  notas: string | null;
  created_at: string;
};

export type Outfit = {
  id: number;
  fecha: string;
  notas: string | null;
  created_at: string;
  prendas?: Prenda[];
};
