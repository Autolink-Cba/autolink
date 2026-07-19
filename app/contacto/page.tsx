import { MapPin, Phone, Instagram, Facebook } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export default function ContactoPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-4xl">
        Contacto
      </h1>
      <p className="mt-2 max-w-lg text-muted-app">
        ¿Tenés dudas sobre comprar, vender o financiar? Escribinos y te
        respondemos a la brevedad.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <ContactForm />

        <div className="space-y-4">
          <div className="overflow-hidden rounded-2xl border border-app">
            <iframe
              title="Ubicación AutoLink"
              src="https://www.google.com/maps?q=Av.+Duarte+Quir%C3%B3s+3800,+C%C3%B3rdoba+Capital,+Argentina&output=embed"
              className="h-56 w-full grayscale"
              loading="lazy"
            />
          </div>

          <div className="rounded-2xl border border-app bg-surface p-5">
            <h3 className="text-sm font-semibold">Datos de contacto</h3>
            <ul className="mt-3 space-y-3 text-sm text-muted-app">
              <li className="flex items-center gap-2"><MapPin size={15} /> Av. Duarte Quirós 3800, Córdoba</li>
              <li className="flex items-center gap-2"><Phone size={15} /> +54 351 3708317</li>
            </ul>
            <div className="mt-4 flex gap-3">
              <a href="#" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full border border-app hover:border-[var(--color-ignition)] hover:text-[var(--color-ignition)]">
                <Instagram size={16} />
              </a>
              <a href="#" aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-full border border-app hover:border-[var(--color-ignition)] hover:text-[var(--color-ignition)]">
                <Facebook size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
