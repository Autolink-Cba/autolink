# AutoLink

Marketplace de compra, venta y financiación de vehículos. Next.js 15, React 19,
TypeScript, Tailwind CSS 4, Framer Motion.

## Requisitos

- Node.js 20+
- npm 10+

## Instalación local

```bash
npm install
npm run dev
```

Abrí http://localhost:3000

## Estructura

```
autolink/
├── app/                   # Rutas (App Router)
│   ├── page.tsx            → Inicio
│   ├── comprar/page.tsx    → Listado + filtros
│   ├── vender/page.tsx     → Publicar vehículo
│   ├── financiacion/page.tsx
│   ├── contacto/page.tsx
│   ├── vehiculo/[slug]/page.tsx → Detalle de vehículo
│   ├── layout.tsx
│   └── globals.css
├── components/             # Componentes reutilizables
├── lib/                    # Datos mock + lógica (financiación, cotizador)
└── public/                 # Assets estáticos
```

## Pendiente de conectar a un backend real

Estas piezas hoy están simuladas para que el producto funcione de punta a
punta en la demo. Cada archivo tiene un comentario `TODO(backend)` marcando
el punto exacto de integración:

1. **Catálogo de vehículos** (`lib/mockData.ts`) → reemplazar por consultas a
   Supabase (tabla `vehicles`) o a tu API de Laravel.
2. **Cotizador** (`lib/quote.ts`, función `obtenerValorMercado`) → conectar a
   una fuente real de precios de Mercado Libre Autos.
3. **Turnos / Google Calendar** (`components/AppointmentCalendar.tsx`) →
   crear una API route con `googleapis` y credenciales OAuth2.
4. **Pago de seña** (`components/BookingDashboard.tsx`) → integrar Checkout
   Pro / Bricks de Mercado Pago.
5. **Formulario de contacto y publicación** (`ContactForm.tsx`,
   `app/vender/page.tsx`) → guardar leads/publicaciones en tu backend.

## Subir a GitHub

```bash
git init
git add .
git commit -m "AutoLink: scaffold inicial"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/autolink.git
git push -u origin main
```
