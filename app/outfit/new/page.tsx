"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { Prenda } from "@/lib/db";

export default function NuevoOutfit() {
  const router = useRouter();
  const [prendas, setPrendas] = useState<Prenda[]>([]);
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [fecha, setFecha] = useState(new Date().toISOString().slice(0, 10));
  const [notas, setNotas] = useState("");
  const [loading, setLoading] = useState(false);
  const [warning, setWarning] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/prendas").then((r) => r.json()).then(setPrendas);
  }, []);

  const toggle = (id: number) => {
    const s = new Set(selected);
    s.has(id) ? s.delete(id) : s.add(id);
    setSelected(s);
  };

  const submit = async () => {
    if (selected.size === 0) return alert("Selecciona al menos una prenda");
    setLoading(true);
    try {
      const res = await fetch("/api/outfits", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ fecha, prenda_ids: [...selected], notas }),
      });
      if (!res.ok) throw new Error("Error");
      router.push("/historial");
      router.refresh();
    } catch (e) {
      alert((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // alerta repetición: ver si alguna seleccionada se usó en <5 días
    (async () => {
      if (selected.size === 0) return setWarning(null);
      const r = await fetch("/api/sugerir");
      const data: (Prenda & { ultima_vez: string | null })[] = await r.json();
      const ahora = new Date(fecha).getTime();
      const recientes = data.filter((p) => selected.has(p.id) && p.ultima_vez && (ahora - new Date(p.ultima_vez).getTime()) / 86400000 < 5);
      if (recientes.length > 0) {
        setWarning(`⚠ ${recientes.map((r) => r.nombre).join(", ")} usada hace menos de 5 días`);
      } else setWarning(null);
    })();
  }, [selected, fecha]);

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <p className="label mb-3">Diario de estilo</p>
      <h1 className="editorial-headline text-5xl md:text-7xl mb-12">Hoy llevé.</h1>

      <div className="grid md:grid-cols-3 gap-6 mb-10">
        <div>
          <p className="label mb-2">Fecha</p>
          <input type="date" className="field" value={fecha} onChange={(e) => setFecha(e.target.value)} />
        </div>
        <div className="md:col-span-2">
          <p className="label mb-2">Notas (opcional)</p>
          <input className="field" placeholder="Reunión, casual viernes, etc." value={notas} onChange={(e) => setNotas(e.target.value)} />
        </div>
      </div>

      {warning && <p className="text-accent text-sm mb-6 tracking-wide">{warning}</p>}

      <p className="label mb-6">Selecciona las piezas — {selected.size} elegidas</p>
      <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-4 mb-12">
        {prendas.map((p) => {
          const isSel = selected.has(p.id);
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => toggle(p.id)}
              className={`group text-left ${isSel ? "ring-2 ring-ink" : ""}`}
            >
              <div className="aspect-[3/4] relative bg-ink/5 overflow-hidden">
                <img src={p.foto_url} alt={p.nombre} className="absolute inset-0 w-full h-full object-cover" />
                {isSel && <div className="absolute inset-0 bg-ink/30 flex items-center justify-center text-paper editorial-headline text-4xl">✓</div>}
              </div>
              <p className="text-xs mt-2 line-clamp-1">{p.nombre}</p>
            </button>
          );
        })}
      </div>

      {prendas.length === 0 && (
        <p className="editorial-headline text-2xl italic text-muted">Primero añade piezas al closet.</p>
      )}

      <button onClick={submit} disabled={loading || selected.size === 0} className="btn w-full md:w-auto disabled:opacity-30">
        {loading ? "Guardando..." : "Registrar outfit"}
      </button>
    </div>
  );
}
