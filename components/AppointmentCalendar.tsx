"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarCheck, Clock, CheckCircle2 } from "lucide-react";

/**
 * Integración con Google Calendar (a completar en backend):
 * 1. Crear credenciales OAuth2 en Google Cloud Console y habilitar Calendar API.
 * 2. Crear una API route (ej. `app/api/calendar/route.ts`) que reciba
 *    { fecha, hora, nombre, email, vehiculoSlug } y use `googleapis` para
 *    insertar un evento vía calendar.events.insert en el calendario del
 *    concesionario/vendedor.
 * 3. Reemplazar `agendarCitaSimulada()` por un `fetch('/api/calendar', ...)`.
 */
async function agendarCitaSimulada(payload: {
  fecha: string;
  hora: string;
  nombre: string;
}) {
  await new Promise((r) => setTimeout(r, 900));
  return { ok: true, eventId: `sim_${Date.now()}` };
}

const HORARIOS = ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00"];

export default function AppointmentCalendar({
  vehiculoNombre,
  prefillNombre = "",
}: {
  vehiculoNombre?: string;
  prefillNombre?: string;
}) {
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");
  const [nombre, setNombre] = useState(prefillNombre);
  const [loading, setLoading] = useState(false);
  const [confirmado, setConfirmado] = useState(false);

  const minDate = new Date().toISOString().split("T")[0];

  async function confirmar(e: React.FormEvent) {
    e.preventDefault();
    if (!fecha || !hora || !nombre) return;
    setLoading(true);
    await agendarCitaSimulada({ fecha, hora, nombre });
    setLoading(false);
    setConfirmado(true);
  }

  if (confirmado) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-2xl border border-app bg-surface p-6 text-center"
      >
        <CheckCircle2 className="mx-auto text-[var(--color-approve)]" size={36} />
        <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-bold">
          Cita confirmada
        </h3>
        <p className="mt-1 text-sm text-muted-app">
          {fecha} a las {hora}{vehiculoNombre ? ` — ${vehiculoNombre}` : ""}. Te enviamos
          la invitación de Google Calendar por email.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={confirmar} className="rounded-2xl border border-app bg-surface p-5 sm:p-6">
      <div className="flex items-center gap-2">
        <CalendarCheck size={18} className="text-[var(--color-ignition)]" />
        <h3 className="font-[family-name:var(--font-display)] text-lg font-bold">
          Agendar visita
        </h3>
      </div>

      <div className="mt-4 space-y-3">
        <input
          required
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Nombre completo"
          className="w-full rounded-xl border border-app bg-app px-3.5 py-2.5 text-sm outline-none focus:border-[var(--color-ignition)]"
        />
        <input
          required
          type="date"
          min={minDate}
          value={fecha}
          onChange={(e) => setFecha(e.target.value)}
          className="w-full rounded-xl border border-app bg-app px-3.5 py-2.5 text-sm outline-none focus:border-[var(--color-ignition)]"
        />
        <div>
          <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-muted-app">
            <Clock size={13} /> Horarios disponibles
          </p>
          <div className="grid grid-cols-4 gap-2">
            {HORARIOS.map((h) => (
              <button
                type="button"
                key={h}
                onClick={() => setHora(h)}
                className={`rounded-lg border px-2 py-2 text-xs font-medium transition-colors ${
                  hora === h
                    ? "border-[var(--color-ignition)] bg-[var(--color-ignition)] text-white"
                    : "border-app bg-app hover:border-[var(--color-ignition)]"
                }`}
              >
                {h}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-ignition)] py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60"
      >
        {loading ? "Agendando..." : "Confirmar cita"}
      </button>
    </form>
  );
}
