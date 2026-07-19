"use client";

import { motion } from "framer-motion";
import { Car, Calculator, BadgeCheck, KeyRound } from "lucide-react";
import FinancingCalculator from "@/components/FinancingCalculator";

const PASOS = [
  { icon: Car, title: "Elegís un vehículo", desc: "Buscá entre miles de publicaciones verificadas." },
  { icon: Calculator, title: "Simulás", desc: "Ajustá anticipo y cuotas hasta encontrar el plan ideal." },
  { icon: BadgeCheck, title: "Aprobación", desc: "Analizamos tu solicitud en menos de 24hs hábiles." },
  { icon: KeyRound, title: "Retirás el vehículo", desc: "Coordinamos la entrega en el concesionario o domicilio." },
];

export default function FinanciacionPage() {
  return (
    <div>
      <section className="border-b border-app bg-surface py-16">
        <div className="mx-auto max-w-4xl px-5 text-center lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight sm:text-5xl"
          >
            Financiá tu próximo vehículo
          </motion.h1>
          <p className="mx-auto mt-4 max-w-xl text-muted-app">
            Simulá tu cuota en tiempo real y solicitá tu financiación 100% online.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-5 py-14 lg:px-8">
        <FinancingCalculator />
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 lg:px-8">
        <h2 className="text-center font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight">
          ¿Cómo funciona?
        </h2>
        <div className="relative mt-10 grid gap-8 sm:grid-cols-4">
          {PASOS.map((paso, i) => (
            <motion.div
              key={paso.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="relative flex flex-col items-center text-center"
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
    </div>
  );
}
