"use client";

import { useMemo, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import VehicleCard from "@/components/VehicleCard";
import { vehicles, marcas, provincias, categorias } from "@/lib/mockData";

const PAGE_SIZE = 6;

function ComprarContent() {
  const params = useSearchParams();

  const [marca, setMarca] = useState(params.get("marca") ?? "");
  const [modelo, setModelo] = useState(params.get("modelo") ?? "");
  const [provincia, setProvincia] = useState(params.get("provincia") ?? "");
  const [categoria, setCategoria] = useState(params.get("categoria") ?? "");
  const [combustible, setCombustible] = useState("");
  const [caja, setCaja] = useState("");
  const [precioMax, setPrecioMax] = useState(params.get("precioMax") ?? "");
  const [visibles, setVisibles] = useState(PAGE_SIZE);
  const [filtrosAbiertos, setFiltrosAbiertos] = useState(false);

  const filtrados = useMemo(() => {
    return vehicles.filter((v) => {
      if (marca && v.marca !== marca) return false;
      if (modelo && !v.modelo.toLowerCase().includes(modelo.toLowerCase())) return false;
      if (provincia && v.provincia !== provincia) return false;
      if (categoria && v.categoria !== categoria) return false;
      if (combustible && v.combustible !== combustible) return false;
      if (caja && v.caja !== caja) return false;
      if (precioMax && v.precio > Number(precioMax)) return false;
      return true;
    });
  }, [marca, modelo, provincia, categoria, combustible, caja, precioMax]);

  const fieldClass =
    "w-full rounded-xl border border-app bg-app px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[var(--color-ignition)]";

  const FiltersPanel = (
    <div className="space-y-4">
      <select className={fieldClass} value={marca} onChange={(e) => setMarca(e.target.value)}>
        <option value="">Todas las marcas</option>
        {marcas.map((m) => <option key={m} value={m}>{m}</option>)}
      </select>
      <input
        className={fieldClass}
        placeholder="Modelo"
        value={modelo}
        onChange={(e) => setModelo(e.target.value)}
      />
      <select className={fieldClass} value={combustible} onChange={(e) => setCombustible(e.target.value)}>
        <option value="">Combustible</option>
        {["Nafta", "Diésel", "GNC", "Híbrido", "Eléctrico"].map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      <select className={fieldClass} value={caja} onChange={(e) => setCaja(e.target.value)}>
        <option value="">Caja</option>
        <option value="Manual">Manual</option>
        <option value="Automática">Automática</option>
      </select>
      <select className={fieldClass} value={provincia} onChange={(e) => setProvincia(e.target.value)}>
        <option value="">Provincia</option>
        {provincias.map((p) => <option key={p} value={p}>{p}</option>)}
      </select>
      <input
        type="number"
        className={fieldClass}
        placeholder="Precio máximo"
        value={precioMax}
        onChange={(e) => setPrecioMax(e.target.value)}
      />
      <select className={fieldClass} value={categoria} onChange={(e) => setCategoria(e.target.value)}>
        <option value="">Categoría</option>
        {categorias.map((c) => <option key={c.nombre} value={c.nombre}>{c.nombre}</option>)}
      </select>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
      <div className="flex items-center justify-between">
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight sm:text-3xl">
          Comprar vehículos
        </h1>
        <button
          onClick={() => setFiltrosAbiertos(true)}
          className="flex items-center gap-2 rounded-full border border-app px-4 py-2 text-sm font-medium lg:hidden"
        >
          <SlidersHorizontal size={15} /> Filtros
        </button>
      </div>
      <p className="mt-1 text-sm text-muted-app">{filtrados.length} vehículos encontrados</p>

      <div className="mt-6 grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-2xl border border-app bg-surface p-5">
            <h2 className="mb-4 text-sm font-semibold">Filtros</h2>
            {FiltersPanel}
          </div>
        </aside>

        <div>
          {filtrados.length === 0 ? (
            <div className="rounded-2xl border border-app bg-surface p-10 text-center text-sm text-muted-app">
              No encontramos vehículos con esos filtros. Probá ajustarlos.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filtrados.slice(0, visibles).map((v, i) => (
                <VehicleCard key={v.id} vehicle={v} index={i} />
              ))}
            </div>
          )}

          {visibles < filtrados.length && (
            <div className="mt-8 flex justify-center">
              <button
                onClick={() => setVisibles((v) => v + PAGE_SIZE)}
                className="rounded-full border border-app px-6 py-2.5 text-sm font-semibold transition-colors hover:border-[var(--color-ignition)] hover:text-[var(--color-ignition)]"
              >
                Cargar más
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile filters drawer */}
      {filtrosAbiertos && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 bg-black/50 lg:hidden"
          onClick={() => setFiltrosAbiertos(false)}
        >
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            onClick={(e) => e.stopPropagation()}
            className="absolute right-0 top-0 h-full w-[85%] max-w-sm overflow-y-auto bg-app p-5"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold">Filtros</h2>
              <button onClick={() => setFiltrosAbiertos(false)} aria-label="Cerrar">
                <X size={18} />
              </button>
            </div>
            {FiltersPanel}
            <button
              onClick={() => setFiltrosAbiertos(false)}
              className="mt-5 w-full rounded-xl bg-[var(--color-ignition)] py-3 text-sm font-semibold text-white"
            >
              Ver resultados
            </button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

export default function ComprarPage() {
  return (
    <Suspense fallback={null}>
      <ComprarContent />
    </Suspense>
  );
}
