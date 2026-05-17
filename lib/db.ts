import { neon } from "@neondatabase/serverless";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not set");
}

export const sql = neon(process.env.DATABASE_URL);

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
