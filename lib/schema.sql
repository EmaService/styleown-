-- StyleOwn schema. Run once on Neon (SQL editor or psql).

CREATE TABLE IF NOT EXISTS prendas (
  id SERIAL PRIMARY KEY,
  nombre TEXT NOT NULL,
  tipo TEXT NOT NULL,
  color TEXT,
  marca TEXT,
  estilo TEXT,
  foto_url TEXT NOT NULL,
  notas TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS outfits (
  id SERIAL PRIMARY KEY,
  fecha DATE NOT NULL UNIQUE,
  notas TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS outfit_prendas (
  outfit_id INT REFERENCES outfits(id) ON DELETE CASCADE,
  prenda_id INT REFERENCES prendas(id) ON DELETE CASCADE,
  PRIMARY KEY (outfit_id, prenda_id)
);

CREATE INDEX IF NOT EXISTS idx_outfits_fecha ON outfits(fecha DESC);
CREATE INDEX IF NOT EXISTS idx_outfit_prendas_prenda ON outfit_prendas(prenda_id);
