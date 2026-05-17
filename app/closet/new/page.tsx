"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const TIPOS = ["Camisa", "Playera", "Suéter", "Saco", "Pantalón", "Jeans", "Short", "Tenis", "Zapato", "Bota", "Accesorio", "Gorra", "Chamarra"];
const ESTILOS = ["Casual", "Formal", "Deportivo", "Streetwear"];

export default function NuevaPrenda() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ nombre: "", tipo: "Camisa", color: "", marca: "", estilo: "Casual", notas: "" });

  const onFile = (f: File | null) => {
    setFile(f);
    if (f) setPreview(URL.createObjectURL(f));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return alert("Sube una foto");
    if (!form.nombre) return alert("Falta el nombre");
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const up = await fetch("/api/upload", { method: "POST", body: fd });
      const { url } = await up.json();

      const res = await fetch("/api/prendas", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...form, foto_url: url }),
      });
      if (!res.ok) throw new Error("Error guardando");
      router.push("/closet");
      router.refresh();
    } catch (err) {
      alert((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <p className="label mb-3">Nueva entrada</p>
      <h1 className="editorial-headline text-5xl mb-12">Una pieza más.</h1>

      <form onSubmit={submit} className="grid md:grid-cols-2 gap-12">
        <div>
          <label className="block aspect-[3/4] bg-ink/5 border border-ink/10 cursor-pointer overflow-hidden relative">
            {preview ? (
              <img src={preview} alt="preview" className="absolute inset-0 w-full h-full object-cover" />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-center p-8">
                <div>
                  <p className="editorial-headline text-4xl mb-2">+</p>
                  <p className="label">Subir fotografía</p>
                </div>
              </div>
            )}
            <input type="file" accept="image/*" className="hidden" onChange={(e) => onFile(e.target.files?.[0] ?? null)} />
          </label>
        </div>

        <div className="space-y-6">
          <div>
            <p className="label mb-2">Nombre</p>
            <input className="field" placeholder="Camisa blanca Oxford" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} />
          </div>

          <div>
            <p className="label mb-2">Tipo</p>
            <select className="field" value={form.tipo} onChange={(e) => setForm({ ...form, tipo: e.target.value })}>
              {TIPOS.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="label mb-2">Color</p>
              <input className="field" placeholder="Blanco" value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} />
            </div>
            <div>
              <p className="label mb-2">Marca</p>
              <input className="field" placeholder="Zara" value={form.marca} onChange={(e) => setForm({ ...form, marca: e.target.value })} />
            </div>
          </div>

          <div>
            <p className="label mb-2">Estilo</p>
            <select className="field" value={form.estilo} onChange={(e) => setForm({ ...form, estilo: e.target.value })}>
              {ESTILOS.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>

          <div>
            <p className="label mb-2">Notas</p>
            <input className="field" placeholder="Opcional" value={form.notas} onChange={(e) => setForm({ ...form, notas: e.target.value })} />
          </div>

          <button disabled={loading} className="btn w-full mt-4">
            {loading ? "Guardando..." : "Archivar pieza"}
          </button>
        </div>
      </form>
    </div>
  );
}
