"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, TrendingDown } from "lucide-react";
import { calcularCotizacion, type QuoteResult } from "@/lib/quote";
import { formatARS } from "@/lib/utils";
import { marcas } from "@/lib/mockData";
import Odometer from "./Odometer";

export default function QuoteEstimator() {
  const [form, setForm] = useState({
    marca: "",
    modelo: "",
    version: "",
    anio: new Date().getFullYear() - 3,
    combustible: "Nafta",
    km: 40000,
    estado: "bueno" as "excelente" | "bueno" | "regular",
  });
  const [resultado, setResultado] = useState<QuoteResult | null>(null);
  const [loading, setLoading] = useState(false);

  async function cotizar(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setResultado(null);
    const r = await calcularCotizacion(form);
    setResultado(r);
    setLoading(false);
  }

  const fieldClass =
    "w-full rounded-xl border border-app bg-app px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[var(--color-ignition)]";

  return (
    <div className="rounded-2xl border border-app bg-surface p-5 sm:p-6">
      <div className="flex items-center gap-2">
        <TrendingDown size={18} className="text-[var(--color-ignition)]" />
        <h3 className="font-[family-name:var(--font-display)] text-lg font-bold">
          Cotizá tu vehículo
        </h3>
      </div>
      <p className="mt-1 text-sm text-muted-app">
        Basado en el valor de mercado actual, menos 20% por compra directa.
      </p>

      <form onSubmit={cotizar} className="mt-5 grid grid-cols-2 gap-3">
        <select
          required
          className={fieldClass}
          value={form.marca}
          onChange={(e) => setForm({ ...form, marca: e.target.value })}
        >
          <option value="">Marca</option>
          {marcas.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
        <input
          required
          placeholder="Modelo"
          className={fieldClass}
          value={form.modelo}
          onChange={(e) => setForm({ ...form, modelo: e.target.value })}
        />
        <input
          placeholder="Versión"
          className={fieldClass}
          value={form.version}
          onChange={(e) => setForm({ ...form, version: e.target.value })}
        />
        <input
          required
          type="number"
          placeholder="Año"
          className={fieldClass}
          value={form.anio}
          onChange={(e) => setForm({ ...form, anio: Number(e.target.value) })}
        />
        <select
          className={fieldClass}
          value={form.combustible}
          onChange={(e) => setForm({ ...form, combustible: e.target.value })}
        >
          {["Nafta", "Diésel", "GNC", "Híbrido", "Eléctrico"].map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <input
          required
          type="number"
          placeholder="Kilómetros"
          className={fieldClass}
          value={form.km}
          onChange={(e) => setForm({ ...form, km: Number(e.target.value) })}
        />
        <select
          className={`${fieldClass} col-span-2`}
          value={form.estado}
          onChange={(e) => setForm({ ...form, estado: e.target.value as typeof form.estado })}
        >
          <option value="excelente">Estado excelente</option>
          <option value="bueno">Estado bueno</option>
          <option value="regular">Estado regular</option>
        </select>

        <button
          type="submit"
          disabled={loading}
          className="col-span-2 mt-1 flex items-center justify-center gap-2 rounded-xl bg-app py-3 text-sm font-semibold text-app ring-1 ring-inset ring-app transition-colors hover:bg-surface-2 disabled:opacity-60"
        >
          {loading && <Loader2 size={15} className="animate-spin" />}
          {loading ? "Calculando..." : "Obtener cotización"}
        </button>
      </form>

      <AnimatePresence>
        {resultado && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-5 rounded-xl bg-surface-2 p-4">
              <p className="text-xs text-muted-app">
                Valor de mercado estimado: {formatARS(resultado.valorMercadoEstimado)}
              </p>
              <p className="mt-1 text-xs text-muted-app">
                Ajustes por km/estado: {resultado.ajusteKmPct + resultado.ajusteEstadoPct}%
                · Descuento AutoLink: {resultado.descuentoAplicadoPct}%
              </p>
              <p className="mt-3 text-xs font-medium text-muted-app">Tu oferta AutoLink</p>
              <Odometer
                value={resultado.ofertaAutoLink}
                prefix="$"
                className="text-2xl font-bold text-[var(--color-ignition)]"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
