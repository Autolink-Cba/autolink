"use client";

import { motion } from "framer-motion";
import { TrendingDown, Tag, CalendarCheck, Wallet } from "lucide-react";

const PASOS = [
  { icon: TrendingDown, title: "Cotizá tu auto", desc: "Completá los datos de tu vehículo y obtené un valor estimado al instante." },
  { icon: Tag, title: "Recibís una oferta", desc: "Te armamos una oferta concreta en base a los datos de tu vehículo." },
  { icon: CalendarCheck, title: "Agendás la inspección", desc: "Elegís día y hora para la inspección vehicular, sin vueltas." },
  { icon: Wallet, title: "Cobrás tu pago", desc: "Recibís el pago de forma ágil, fácil y segura." },
];

export default function SellSteps() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 lg:px-8">
      <h2 className="text-center font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight">
        Cómo vender tu auto
      </h2>
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {PASOS.map((paso, i) => (
          <motion.div
            key={paso.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="flex flex-col items-center text-center"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-ignition)] text-white">
              <paso.icon size={22} />
            </span>
            <span className="mt-3 text-xs font-semibold text-muted-app">Paso {i + 1}</span>
            <h3 className="mt-1 font-semibold">{paso.title}</h3>
            <p className="mt-1 text-sm text-muted-app">{paso.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
