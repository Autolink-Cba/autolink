import { notFound } from "next/navigation";
import Image from "next/image";
import { Gauge, Fuel, Cog } from "lucide-react";
import { vehicles } from "@/lib/mockData";
import { formatKm } from "@/lib/utils";
import FinancingCalculator from "@/components/FinancingCalculator";
import QuoteEstimator from "@/components/QuoteEstimator";
import BookingDashboard from "@/components/BookingDashboard";
import AppointmentCalendar from "@/components/AppointmentCalendar";
import Odometer from "@/components/Odometer";

export function generateStaticParams() {
  return vehicles.map((v) => ({ slug: v.slug }));
}

export default async function VehiculoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vehicle = vehicles.find((v) => v.slug === slug);
  if (!vehicle) notFound();

  const specs = [
    { icon: Gauge, label: formatKm(vehicle.km) },
    { icon: Fuel, label: vehicle.combustible },
    { icon: Cog, label: vehicle.caja },
  ];

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
        <div>
          {/* Gallery */}
          <div className="grid grid-cols-4 gap-2">
            <div className="relative col-span-4 aspect-[16/10] overflow-hidden rounded-2xl bg-surface-2 sm:col-span-3">
              <Image
                src={vehicle.imagenes[0]}
                alt={`${vehicle.marca} ${vehicle.modelo}`}
                fill
                priority
                className="object-cover"
              />
            </div>
            <div className="col-span-4 grid grid-cols-4 gap-2 sm:col-span-1 sm:grid-cols-1">
              {(vehicle.imagenes[1] ? vehicle.imagenes : [vehicle.imagenes[0], vehicle.imagenes[0]])
                .slice(0, 3)
                .map((src, i) => (
                  <div key={i} className="relative aspect-square overflow-hidden rounded-xl bg-surface-2 sm:aspect-auto sm:h-[9.6rem]">
                    <Image src={src} alt="" fill className="object-cover" />
                  </div>
                ))}
            </div>
          </div>

          <div className="mt-6">
            <p className="text-sm text-muted-app">{vehicle.marca} · {vehicle.anio}</p>
            <h1 className="mt-1 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight">
              {vehicle.marca} {vehicle.modelo} {vehicle.version}
            </h1>

            <div className="mt-4 flex flex-wrap gap-4">
              {specs.map((s) => (
                <span key={s.label} className="flex items-center gap-1.5 rounded-full border border-app bg-surface px-3 py-1.5 text-sm text-muted-app">
                  <s.icon size={14} /> {s.label}
                </span>
              ))}
            </div>

            <p className="mt-6 leading-relaxed text-muted-app">{vehicle.descripcion}</p>

            <div className="mt-8">
              <AppointmentCalendar vehiculoNombre={`${vehicle.marca} ${vehicle.modelo}`} />
            </div>
          </div>
        </div>

        {/* Sidebar: price + booking + calculators */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-app bg-surface p-6">
            <p className="text-xs text-muted-app">Precio de publicación</p>
            <Odometer value={vehicle.precio} prefix="$" className="mt-1 text-3xl font-bold" />
          </div>

          <BookingDashboard
            vehiculoNombre={`${vehicle.marca} ${vehicle.modelo}`}
            precio={vehicle.precio}
          />

          <FinancingCalculator precioInicial={vehicle.precio} />

          <QuoteEstimator />
        </div>
      </div>
    </div>
  );
}
