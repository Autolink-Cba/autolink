"use client";

import { motion } from "framer-motion";
import { ShieldCheck, BadgeCheck, Award } from "lucide-react";

const ITEMS = [
  {
    icon: ShieldCheck,
    title: "Seguridad",
    desc: "Pagos protegidos y proceso de compra/venta transparente de punta a punta.",
  },
  {
    icon: BadgeCheck,
    title: "Verificados",
    desc: "Cada publicación pasa un chequeo de documentación antes de publicarse.",
  },
  {
    icon: Award,
    title: "Garantía",
    desc: "Vehículos con garantía extendida disponible y soporte post-venta.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <h2 className="text-center font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight">
        ¿Por qué elegirnos?
      </h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {ITEMS.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="group rounded-2xl border border-app bg-surface p-6 transition-all hover:-translate-y-1 hover:border-[var(--color-ignition)]"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-2 text-[var(--color-ignition)] transition-colors group-hover:bg-[var(--color-ignition)] group-hover:text-white">
              <item.icon size={20} />
            </span>
            <h3 className="mt-4 font-semibold">{item.title}</h3>
            <p className="mt-1.5 text-sm text-muted-app">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
