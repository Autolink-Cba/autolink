"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Handshake, Zap, ShieldCheck } from "lucide-react";

const TARJETAS = [
  {
    icon: Handshake,
    titulo: "Fácil",
    subtitulo: "Entregás tu auto y recibís el pago directamente en tu cuenta.",
  },
  {
    icon: Zap,
    titulo: "Rápido",
    subtitulo:
      "Nos encargamos de toda la gestoría del vehículo, para que no tengas que modificar tus tiempos en trámites burocráticos.",
  },
  {
    icon: ShieldCheck,
    titulo: "Seguro",
    subtitulo: "Recibís el pago en tu cuenta, sin trámites complicados, al instante.",
  },
];

function FlipCard({
  icon: Icon,
  titulo,
  subtitulo,
  index,
}: {
  icon: React.ElementType;
  titulo: string;
  subtitulo: string;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Triggers automatically when the card is well into view — covers touch
  // devices (Android/iOS) where there's no hover, by flipping on scroll.
  const inView = useInView(ref, { once: false, amount: 0.6 });
  const [hovered, setHovered] = useState(false);
  const flipped = hovered || inView;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="[perspective:1200px]"
    >
      <div
        ref={ref}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative h-52 w-full [transform-style:preserve-3d] transition-transform duration-700"
        style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
      >
        {/* Front */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-2xl border border-app bg-surface p-6 text-center [backface-visibility:hidden]">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-2 text-[var(--color-ignition)]">
            <Icon size={22} />
          </span>
          <h3 className="font-[family-name:var(--font-display)] text-lg font-bold">{titulo}</h3>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-2xl bg-[var(--color-ignition)] p-6 text-center text-white [backface-visibility:hidden]"
          style={{ transform: "rotateY(180deg)" }}
        >
          <h3 className="font-[family-name:var(--font-display)] text-lg font-bold">{titulo}</h3>
          <p className="text-sm opacity-90">{subtitulo}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function SellFlipCards() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 lg:px-8">
      <h2 className="text-center font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight">
        Compramos tu auto en menos de 24hs
      </h2>
      <p className="mt-2 text-center text-muted-app">Simple, rápido y seguro</p>

      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {TARJETAS.map((t, i) => (
          <FlipCard key={t.titulo} icon={t.icon} titulo={t.titulo} subtitulo={t.subtitulo} index={i} />
        ))}
      </div>
    </section>
  );
}
