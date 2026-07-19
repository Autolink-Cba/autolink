"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";
import { marcas, provincias } from "@/lib/mockData";

export default function SearchBar() {
  const router = useRouter();
  const [marca, setMarca] = useState("");
  const [modelo, setModelo] = useState("");
  const [provincia, setProvincia] = useState("");
  const [precioMax, setPrecioMax] = useState("");
  const [anioMin, setAnioMin] = useState("");
  const [kmMax, setKmMax] = useState("");

  function buscar() {
    const params = new URLSearchParams();
    if (marca) params.set("marca", marca);
    if (modelo) params.set("modelo", modelo);
    if (provincia) params.set("provincia", provincia);
    if (precioMax) params.set("precioMax", precioMax);
    if (anioMin) params.set("anioMin", anioMin);
    if (kmMax) params.set("kmMax", kmMax);
    router.push(`/comprar?${params.toString()}`);
  }

  const fieldClass =
    "w-full rounded-xl border border-app bg-surface px-3.5 py-2.5 text-sm text-app outline-none transition-colors focus:border-[var(--color-ignition)]";

  return (
    <div className="mx-auto max-w-4xl rounded-2xl border border-app bg-surface/80 p-3 shadow-xl shadow-black/5 backdrop-blur-md sm:p-4">
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
        <select
          aria-label="Marca"
          className={fieldClass}
          value={marca}
          onChange={(e) => setMarca(e.target.value)}
        >
          <option value="">Marca</option>
          {marcas.map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>

        <input
          aria-label="Modelo"
          placeholder="Modelo"
          className={fieldClass}
          value={modelo}
          onChange={(e) => setModelo(e.target.value)}
        />

        <select
          aria-label="Provincia"
          className={fieldClass}
          value={provincia}
          onChange={(e) => setProvincia(e.target.value)}
        >
          <option value="">Provincia</option>
          {provincias.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>

        <input
          aria-label="Precio máximo"
          type="number"
          placeholder="Precio máx."
          className={fieldClass}
          value={precioMax}
          onChange={(e) => setPrecioMax(e.target.value)}
        />

        <input
          aria-label="Año mínimo"
          type="number"
          placeholder="Año desde"
          className={fieldClass}
          value={anioMin}
          onChange={(e) => setAnioMin(e.target.value)}
        />

        <input
          aria-label="Kilómetros máximos"
          type="number"
          placeholder="Km máx."
          className={fieldClass}
          value={kmMax}
          onChange={(e) => setKmMax(e.target.value)}
        />
      </div>

      <button
        onClick={buscar}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-ignition)] py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.01] active:scale-[0.99]"
      >
        <Search size={16} />
        Buscar vehículos
      </button>
    </div>
  );
}
