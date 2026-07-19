import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import VehicleCard from "@/components/VehicleCard";
import FinancingCalculator from "@/components/FinancingCalculator";
import WhyChooseUs from "@/components/WhyChooseUs";
import { vehicles } from "@/lib/mockData";

export default function Home() {
  const destacados = vehicles.filter((v) => v.destacado).slice(0, 4);

  return (
    <>
      <Hero />
      <Categories />

      <section className="mx-auto max-w-7xl px-5 py-4 lg:px-8">
        <div className="flex items-end justify-between">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight">
            Autos destacados
          </h2>
          <Link
            href="/comprar"
            className="flex items-center gap-1 text-sm font-semibold text-[var(--color-ignition)]"
          >
            Ver todos <ArrowRight size={15} />
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {destacados.map((v, i) => (
            <VehicleCard key={v.id} vehicle={v} index={i} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight">
              Financiá sin complicaciones
            </h2>
            <p className="mt-3 max-w-md text-muted-app">
              Simulá tu cuota en segundos y solicitá financiación directamente
              desde la publicación del vehículo que elijas.
            </p>
            <Link
              href="/financiacion"
              className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[var(--color-ignition)]"
            >
              Conocer más <ArrowRight size={15} />
            </Link>
          </div>
          <FinancingCalculator />
        </div>
      </section>

      <WhyChooseUs />
    </>
  );
}
