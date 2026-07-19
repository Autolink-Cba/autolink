"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ShieldCheck, CreditCard, User } from "lucide-react";
import { formatARS } from "@/lib/utils";
import Odometer from "./Odometer";
import AppointmentCalendar from "./AppointmentCalendar";

const senaSchema = z.object({
  nombreCompleto: z.string().min(3, "Ingresá tu nombre completo"),
  domicilio: z.string().min(5, "Ingresá tu domicilio"),
  dni: z.string().regex(/^\d{7,8}$/, "DNI inválido (7-8 dígitos)"),
});
type SenaForm = z.infer<typeof senaSchema>;

/**
 * Pago de seña: en producción, reemplazar `procesarPagoSimulado` por la
 * integración real (Mercado Pago Checkout Pro / Bricks es la opción más
 * directa para el mercado argentino). El backend debe crear una preferencia
 * de pago por el 30% del valor del vehículo y confirmar el webhook antes de
 * marcar la reserva como pagada.
 */
async function procesarPagoSimulado() {
  await new Promise((r) => setTimeout(r, 1200));
  return { ok: true };
}

export default function BookingDashboard({
  vehiculoNombre,
  precio,
}: {
  vehiculoNombre: string;
  precio: number;
}) {
  const [step, setStep] = useState<"datos" | "pago" | "cita">("datos");
  const [procesando, setProcesando] = useState(false);
  const [datos, setDatos] = useState<SenaForm | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SenaForm>({ resolver: zodResolver(senaSchema) });

  const sena = Math.round(precio * 0.3);

  function onDatos(values: SenaForm) {
    setDatos(values);
    setStep("pago");
  }

  async function onPagar() {
    setProcesando(true);
    await procesarPagoSimulado();
    setProcesando(false);
    setStep("cita");
  }

  return (
    <div className="rounded-2xl border border-app bg-surface p-5 sm:p-6">
      <div className="flex items-center gap-2">
        <ShieldCheck size={18} className="text-[var(--color-ignition)]" />
        <h3 className="font-[family-name:var(--font-display)] text-lg font-bold">
          Reservar este vehículo
        </h3>
      </div>
      <p className="mt-1 text-sm text-muted-app">
        Asegurá el vehículo con una seña del 30% mientras coordinás el retiro.
      </p>

      <div className="mt-4 rounded-xl bg-surface-2 p-4">
        <p className="text-xs text-muted-app">Seña a pagar (30% del valor)</p>
        <Odometer value={sena} prefix="$" className="text-2xl font-bold text-[var(--color-ignition)]" />
        <p className="mt-1 text-xs text-muted-app">Sobre un valor total de {formatARS(precio)}</p>
      </div>

      {/* Step indicator */}
      <div className="mt-5 flex items-center gap-2 text-xs text-muted-app">
        {["Datos", "Pago", "Cita"].map((label, i) => {
          const active = ["datos", "pago", "cita"][i] === step;
          const done = ["datos", "pago", "cita"].indexOf(step) > i;
          return (
            <div key={label} className="flex items-center gap-2">
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-semibold ${
                  active || done
                    ? "bg-[var(--color-ignition)] text-white"
                    : "bg-surface-2 text-muted-app ring-1 ring-inset ring-app"
                }`}
              >
                {i + 1}
              </span>
              {label}
              {i < 2 && <span className="mx-1 h-px w-4 bg-app" />}
            </div>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {step === "datos" && (
          <motion.form
            key="datos"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            onSubmit={handleSubmit(onDatos)}
            className="mt-5 space-y-3"
          >
            <div className="flex items-center gap-1.5 text-xs font-medium text-muted-app">
              <User size={13} /> Datos del comprador
            </div>
            <div>
              <input
                {...register("nombreCompleto")}
                placeholder="Nombre completo"
                className="w-full rounded-xl border border-app bg-app px-3.5 py-2.5 text-sm outline-none focus:border-[var(--color-ignition)]"
              />
              {errors.nombreCompleto && (
                <p className="mt-1 text-xs text-[var(--color-ignition)]">{errors.nombreCompleto.message}</p>
              )}
            </div>
            <div>
              <input
                {...register("domicilio")}
                placeholder="Domicilio"
                className="w-full rounded-xl border border-app bg-app px-3.5 py-2.5 text-sm outline-none focus:border-[var(--color-ignition)]"
              />
              {errors.domicilio && (
                <p className="mt-1 text-xs text-[var(--color-ignition)]">{errors.domicilio.message}</p>
              )}
            </div>
            <div>
              <input
                {...register("dni")}
                placeholder="DNI"
                inputMode="numeric"
                className="w-full rounded-xl border border-app bg-app px-3.5 py-2.5 text-sm outline-none focus:border-[var(--color-ignition)]"
              />
              {errors.dni && (
                <p className="mt-1 text-xs text-[var(--color-ignition)]">{errors.dni.message}</p>
              )}
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-[var(--color-ignition)] py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.01] active:scale-[0.99]"
            >
              Continuar al pago
            </button>
          </motion.form>
        )}

        {step === "pago" && datos && (
          <motion.div
            key="pago"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            className="mt-5 space-y-4"
          >
            <div className="flex items-center gap-1.5 text-xs font-medium text-muted-app">
              <CreditCard size={13} /> Confirmar pago de seña
            </div>
            <div className="rounded-xl bg-surface-2 p-3 text-xs text-muted-app">
              <p>{datos.nombreCompleto} · DNI {datos.dni}</p>
              <p className="mt-0.5">{datos.domicilio}</p>
            </div>
            <button
              onClick={onPagar}
              disabled={procesando}
              className="w-full rounded-xl bg-[var(--color-ignition)] py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60"
            >
              {procesando ? "Procesando pago..." : `Pagar ${formatARS(sena)} con Mercado Pago`}
            </button>
            <p className="text-center text-[11px] text-muted-app">
              Pago simulado en esta demo. Se integra con Checkout Pro de Mercado Pago.
            </p>
          </motion.div>
        )}

        {step === "cita" && datos && (
          <motion.div
            key="cita"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            className="mt-5"
          >
            <p className="mb-3 text-xs text-muted-app">
              Seña confirmada. Elegí un turno para retirar o ver el vehículo.
            </p>
            <AppointmentCalendar vehiculoNombre={vehiculoNombre} prefillNombre={datos.nombreCompleto} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
