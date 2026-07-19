"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Car, Truck, Bike, CarFront, Box, Warehouse } from "lucide-react";
  import { categorias } from "@/lib/mockData";

  const ICONS: Record<string, React.ElementType> = {
    car: Car,
    suv: CarFront,
    truck: Truck,
    bike: Bike,
    van: Box,
    comercial: Warehouse,
  };

export default function Categories() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight">
        Explorá por categoría
      </h2>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {categorias.map((cat, i) => {
          const Icon = ICONS[cat.icono];
          return (
            <motion.div
              key={cat.nombre}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Link
                href={`/comprar?categoria=${cat.nombre}`}
                className="group flex flex-col items-center gap-3 rounded-2xl border border-app bg-surface px-4 py-7 text-center transition-all hover:-translate-y-1 hover:border-[var(--color-ignition)] hover:shadow-lg hover:shadow-[var(--color-ignition-dim)]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-2 text-app transition-colors group-hover:bg-[var(--color-ignition)] group-hover:text-white">
                  <Icon size={20} />
                </span>
                <span className="text-sm font-medium">{cat.nombre}</span>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
