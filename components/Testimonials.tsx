"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const TESTIMONIOS = [
  {
    nombre: "Marina Sosa",
    vehiculo: "Volkswagen Gol Trend",
    texto:
      "Pensé que iba a ser un dolor de cabeza vender el auto, pero en dos días ya tenía la plata en mi cuenta. Todo clarísimo desde la cotización hasta el pago.",
  },
  {
    nombre: "Diego Ferreyra",
    vehiculo: "Toyota Hilux",
    texto:
      "Lo mejor fue no tener que ocuparme de la gestoría. Agendé la inspección, la aprobaron y listo, sin vueltas ni negociaciones eternas.",
  },
  {
    nombre: "Lucía Bianchi",
    vehiculo: "Fiat Cronos",
    texto:
      "Cotizé por curiosidad y terminé vendiendo esa misma semana. La oferta fue justa y el pago llegó al instante como decían.",
  },
];

export default function Testimonials() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 lg:px-8">
      <h2 className="text-center font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight">
        Lo que dicen quienes ya vendieron
      </h2>

      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {TESTIMONIOS.map((t, i) => (
          <motion.div
            key={t.nombre}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="flex flex-col rounded-2xl border border-app bg-surface p-6"
          >
            <Quote size={22} className="text-[var(--color-ignition)]" />
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-app">{t.texto}</p>
            <div className="mt-5 border-t border-app pt-4">
              <p className="text-sm font-semibold">{t.nombre}</p>
              <p className="text-xs text-muted-app">Vendió {t.vehiculo}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
