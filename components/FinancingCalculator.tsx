"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Info } from "lucide-react";
import { calcularCuota, TASA_ANUAL_REFERENCIA } from "@/lib/financing";
import { formatARS } from "@/lib/utils";
import Odometer from "./Odometer";

export default function FinancingCalculator({
  precioInicial = 20000000,
}: {
  precioInicial?: number;
}) {
  const [precio, setPrecio] = useState(precioInicial);
  const [anticipoPct, setAnticipoPct] = useState(30);
  const [cuotas, setCuotas] = useState(36);

  const anticipo = Math.round((precio * anticipoPct) / 100);

  const resultado = useMemo(
    () =>
      calcularCuota({
        precioVehiculo: precio,
        anticipo,
        cantidadCuotas: cuotas,
        tasaAnualPct: TASA_ANUAL_REFERENCIA,
      }),
    [precio, anticipo, cuotas]
  );

  const fieldClass =
    "w-full rounded-xl border border-app bg-app px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[var(--color-ignition)]";

  return (
    <div className="rounded-2xl border border-app bg-surface p-5 sm:p-6">
      <h3 className="font-[family-name:var(--font-display)] text-lg font-bold">
        Calculadora de cuotas
      </h3>
      <p className="mt-1 text-sm text-muted-app">
        Estimación referencial, no constituye una oferta de crédito.
      </p>

      <div className="mt-5 space-y-4">
        <label className="block text-sm font-medium">
          Precio del vehículo
          <input
            type="number"
            className={`${fieldClass} mt-1.5`}
            value={precio}
            onChange={(e) => setPrecio(Number(e.target.value) || 0)}
          />
        </label>

        <label className="block text-sm font-medium">
          Anticipo — {anticipoPct}% ({formatARS(anticipo)})
          <input
            type="range"
            min={10}
            max={80}
            step={5}
            value={anticipoPct}
            onChange={(e) => setAnticipoPct(Number(e.target.value))}
            className="mt-2 w-full accent-[var(--color-ignition)]"
          />
        </label>

        <label className="block text-sm font-medium">
          Cantidad de cuotas
          <select
            className={`${fieldClass} mt-1.5`}
            value={cuotas}
            onChange={(e) => setCuotas(Number(e.target.value))}
          >
            {[12, 18, 24, 36, 48, 60].map((c) => (
              <option key={c} value={c}>{c} meses</option>
            ))}
          </select>
        </label>
      </div>

      <motion.div
        key={resultado.cuotaMensual}
        initial={{ opacity: 0.4 }}
        animate={{ opacity: 1 }}
        className="mt-6 rounded-xl bg-surface-2 p-4"
      >
        <p className="text-xs text-muted-app">Cuota mensual estimada</p>
        <Odometer
          value={resultado.cuotaMensual}
          prefix="$"
          className="mt-1 text-3xl font-bold text-[var(--color-ignition)]"
        />
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-xs text-muted-app">
          <span>Monto financiado: {formatARS(resultado.montoFinanciado)}</span>
          <span>Costo total: {formatARS(resultado.costoTotal)}</span>
          <span>TNA referencial: {TASA_ANUAL_REFERENCIA}%</span>
        </div>
      </motion.div>

      <div className="mt-4 flex items-start gap-2 text-xs text-muted-app">
        <Info size={14} className="mt-0.5 shrink-0" />
        <p>
          Sistema francés de amortización. La tasa final depende de tu perfil
          crediticio y la entidad financiera al momento de la solicitud.
        </p>
      </div>

      <button className="mt-5 w-full rounded-xl bg-[var(--color-ignition)] py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.01] active:scale-[0.99]">
        Solicitar financiación
      </button>
    </div>
  );
}
