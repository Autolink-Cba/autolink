import Link from "next/link";
import Image from "next/image";
import { Instagram, Facebook, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-app bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <Image
                src="/logo-icon.png"
                alt="AutoLink"
                width={34}
                height={34}
                className="h-8 w-8 object-contain"
              />
              <span className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight">
                <span style={{ color: "var(--color-navy)" }}>Auto</span>
                <span className="text-[var(--color-ignition)]">Link</span>
              </span>
            </div>
            <p className="mt-3 text-sm text-muted-app">
              El sitio automotor pensado para comprar, vender y financiar
              sin vueltas.
            </p>
            <div className="mt-4 flex gap-3">
              <a href="#" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full border border-app text-muted-app hover:border-[var(--color-ignition)] hover:text-[var(--color-ignition)]">
                <Instagram size={16} />
              </a>
              <a href="#" aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-full border border-app text-muted-app hover:border-[var(--color-ignition)] hover:text-[var(--color-ignition)]">
                <Facebook size={16} />
              </a>
              <a href="#" aria-label="WhatsApp" className="flex h-9 w-9 items-center justify-center rounded-full border border-app text-muted-app hover:border-[var(--color-ignition)] hover:text-[var(--color-ignition)]">
                <MessageCircle size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold">Explorar</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-app">
              <li><Link href="/catalogo" className="hover:text-app">Comprar</Link></li>
              <li><Link href="/vender" className="hover:text-app">Vender</Link></li>
              <li><Link href="/financiacion" className="hover:text-app">Financiación</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold">Categorías</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-app">
              <li><Link href="/comprar?categoria=Autos" className="hover:text-app">Autos</Link></li>
              <li><Link href="/comprar?categoria=SUV" className="hover:text-app">SUV</Link></li>
              <li><Link href="/comprar?categoria=Camionetas" className="hover:text-app">Camionetas</Link></li>
              <li><Link href="/comprar?categoria=Comerciales" className="hover:text-app">Comerciales</Link></li>
              <li><Link href="/comprar?categoria=Motos" className="hover:text-app">Motos</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold">Contacto</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-app">
              <li>hola.autolink@gmail.com
</li>
              <li>+54 351 3708317</li>
              <li><Link href="/contacto" className="hover:text-app">Ver formulario →</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-app pt-6 text-xs text-muted-app md:flex-row">
          <p>© {new Date().getFullYear()} AutoLink. Todos los derechos reservados.</p>
          <p>Hecho por Codix 🚀</p>
        </div>
      </div>
    </footer>
  );
}