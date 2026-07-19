"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import type { Vehicle } from "@/lib/mockData";
import { formatKm } from "@/lib/utils";
import Odometer from "./Odometer";

// TODO: reemplazar por el número real de WhatsApp del negocio, en formato
// internacional sin signos: código de país (54) + código de área SIN el 0 +
// número SIN el 9 inicial. Ejemplo para un celu de Córdoba (351) 123-4567:
// "5493511234567".
const WHATSAPP_NUMERO = "5493513708317";
export default function VehicleCard({ vehicle, index = 0 }: { vehicle: Vehicle; index?: number }) {
  const mensaje = encodeURIComponent(
    `Hola, me interesa ${vehicle.marca} ${vehicle.modelo}, lo vi en la web`
  );
  const whatsappHref = `https://wa.me/${WHATSAPP_NUMERO}?text=${mensaje}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.3) }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-app bg-surface transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--color-ignition)] hover:shadow-2xl hover:shadow-black/10"
    >
      <Link href={`/vehiculo/${vehicle.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-surface-2">
        <Image
          src={vehicle.imagenes[0]}
          alt={`${vehicle.marca} ${vehicle.modelo}`}
          fill
          sizes="(max-width: 768px) 100vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {vehicle.etiqueta && (
          <span className="absolute left-3 top-3 rounded-full bg-[var(--color-ignition)] px-2.5 py-1 text-[11px] font-semibold text-white">
            {vehicle.etiqueta}
          </span>
        )}
        <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
          <BadgeCheck size={12} /> Verificado
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs text-muted-app">{vehicle.anio} · {formatKm(vehicle.km)} · {vehicle.combustible}</p>
        <h3 className="mt-1 font-[family-name:var(--font-display)] text-base font-bold leading-tight">
          {vehicle.marca} {vehicle.modelo}
        </h3>
        <p className="text-sm text-muted-app">{vehicle.version}</p>

        <div className="mt-3 flex items-center justify-between">
          <Odometer value={vehicle.precio} prefix="$" className="text-lg font-bold text-app" />
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-app pt-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Consultar por WhatsApp sobre ${vehicle.marca} ${vehicle.modelo}`}
            onClick={(e) => e.stopPropagation()}
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#25D366] transition-colors hover:bg-surface-2"
          >
            <svg viewBox="0 0 24 24" width={18} height={18} fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.472-.148-.67.15-.198.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12.001 2C6.478 2 2 6.477 2 12c0 1.876.52 3.63 1.42 5.13L2 22l4.998-1.393A9.95 9.95 0 0 0 12.001 22C17.523 22 22 17.523 22 12S17.523 2 12.001 2zm0 18.2a8.16 8.16 0 0 1-4.166-1.14l-.299-.177-3.15.878.84-3.08-.194-.316A8.17 8.17 0 0 1 3.8 12c0-4.526 3.674-8.2 8.201-8.2 4.526 0 8.2 3.674 8.2 8.2 0 4.527-3.674 8.2-8.2 8.2z" />
            </svg>
          </a>
          <Link
            href={`/vehiculo/${vehicle.slug}`}
            className="rounded-full border border-app px-3.5 py-1.5 text-xs font-semibold transition-colors group-hover:border-[var(--color-ignition)] group-hover:bg-[var(--color-ignition)] group-hover:text-white"
          >
            Ver detalle
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
