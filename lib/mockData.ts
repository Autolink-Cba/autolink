export type Vehicle = {
  id: string;
  slug: string;
  marca: string;
  modelo: string;
  version: string;
  anio: number;
  precio: number;
  km: number;
  combustible: "Nafta" | "Diésel" | "Híbrido" | "Eléctrico" | "GNC";
  caja: "Manual" | "Automática";
  color: string;
  provincia: string;
  categoria: "Autos" | "SUV" | "Camionetas" | "Motos" | "Utilitarios" | "Comerciales";
  destacado: boolean;
  etiqueta?: "Destacado" | "Precio de oferta" | "Nuevo ingreso";
  verificado: boolean;
  vendedor: { nombre: string; tipo: "Particular" | "Concesionaria"; rating: number };
  imagenes: string[];
  descripcion: string;
};

// Mirrors the shape a future `vehicles` table in Supabase would return.
export const vehicles: Vehicle[] = [
  {
    id: "1",
    slug: "toyota-corolla-xei-2023",
    marca: "Toyota",
    modelo: "Corolla",
    version: "XEi CVT",
    anio: 2023,
    precio: 28500000,
    km: 18200,
    combustible: "Nafta",
    caja: "Automática",
    color: "Gris Plata",
    provincia: "Buenos Aires",
    categoria: "Autos",
    destacado: true,
    etiqueta: "Destacado",
    verificado: true,
    vendedor: { nombre: "Toyota Norte", tipo: "Concesionaria", rating: 4.8 },
    imagenes: [
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1550355191-aa8a80b41353?q=80&w=1600&auto=format&fit=crop",
    ],
    descripcion:
      "Único dueño, service oficial al día, garantía de fábrica vigente hasta 2027. Interior en excelente estado, sin detalles.",
  },
  {
    id: "2",
    slug: "vw-taos-highline-2022",
    marca: "Volkswagen",
    modelo: "Taos",
    version: "Highline 250 TSI",
    anio: 2022,
    precio: 32900000,
    km: 34500,
    combustible: "Nafta",
    caja: "Automática",
    color: "Azul Biscay",
    provincia: "Córdoba",
    categoria: "SUV",
    destacado: true,
    etiqueta: "Destacado",
    verificado: true,
    vendedor: { nombre: "Marcelo D.", tipo: "Particular", rating: 4.6 },
    imagenes: [
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1600&auto=format&fit=crop",
    ],
    descripcion:
      "Full equipo, techo panorámico, cuero, Digital Cockpit. Todos los service en concesionario oficial.",
  },
  {
    id: "3",
    slug: "ford-ranger-limited-2021",
    marca: "Ford",
    modelo: "Ranger",
    version: "Limited 3.2 4x4",
    anio: 2021,
    precio: 41200000,
    km: 62000,
    combustible: "Diésel",
    caja: "Automática",
    color: "Blanco Ártico",
    provincia: "Santa Fe",
    categoria: "Camionetas",
    destacado: true,
    etiqueta: "Nuevo ingreso",
    verificado: true,
    vendedor: { nombre: "Rutas del Litoral", tipo: "Concesionaria", rating: 4.7 },
    imagenes: [
      "https://images.unsplash.com/photo-1594502184342-2e12f877aa73?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583267746897-2cf415887172?q=80&w=1600&auto=format&fit=crop",
    ],
    descripcion:
      "4x4 real, barras antivuelco, caja automática de 10 marchas. Ideal uso mixto ciudad y ruta.",
  },
  {
    id: "4",
    slug: "honda-cb-500f-2020",
    marca: "Honda",
    modelo: "CB 500F",
    version: "ABS",
    anio: 2020,
    precio: 8900000,
    km: 15800,
    combustible: "Nafta",
    caja: "Manual",
    color: "Rojo",
    provincia: "Mendoza",
    categoria: "Motos",
    destacado: false,
    verificado: true,
    vendedor: { nombre: "Lucas P.", tipo: "Particular", rating: 4.9 },
    imagenes: [
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=1600&auto=format&fit=crop",
    ],
    descripcion: "Naked de uso urbano, muy cuidada, service en Honda oficial, nunca caída.",
  },
  {
    id: "5",
    slug: "renault-kangoo-express-2019",
    marca: "Renault",
    modelo: "Kangoo",
    version: "Express 1.6",
    anio: 2019,
    precio: 14300000,
    km: 88000,
    combustible: "Nafta",
    caja: "Manual",
    color: "Blanco",
    provincia: "Buenos Aires",
    categoria: "Utilitarios",
    destacado: false,
    etiqueta: "Precio de oferta",
    verificado: false,
    vendedor: { nombre: "Distribuidora San Martín", tipo: "Concesionaria", rating: 4.3 },
    imagenes: [
      "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=1600&auto=format&fit=crop",
    ],
    descripcion: "Ideal para trabajo, motor 1.6 nafta, cerramiento total, service reciente.",
  },
  {
    id: "6",
    slug: "chevrolet-tracker-premier-2023",
    marca: "Chevrolet",
    modelo: "Tracker",
    version: "Premier 1.2T",
    anio: 2023,
    precio: 26800000,
    km: 9800,
    combustible: "Nafta",
    caja: "Automática",
    color: "Negro Ébano",
    provincia: "Córdoba",
    categoria: "SUV",
    destacado: true,
    etiqueta: "Destacado",
    verificado: true,
    vendedor: { nombre: "Chevrolet Centro", tipo: "Concesionaria", rating: 4.8 },
    imagenes: [
      "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=1600&auto=format&fit=crop",
    ],
    descripcion: "Prácticamente 0km, turbo 1.2, central multimedia 10\", garantía vigente.",
  },
  {
    id: "7",
    slug: "fiat-cronos-drive-2022",
    marca: "Fiat",
    modelo: "Cronos",
    version: "Drive 1.3",
    anio: 2022,
    precio: 17250000,
    km: 41000,
    combustible: "GNC",
    caja: "Manual",
    color: "Gris Colosseo",
    provincia: "Santa Fe",
    categoria: "Autos",
    destacado: false,
    etiqueta: "Precio de oferta",
    verificado: true,
    vendedor: { nombre: "Valeria G.", tipo: "Particular", rating: 4.5 },
    imagenes: [
      "https://images.unsplash.com/photo-1619682817481-e994891cd1f5?q=80&w=1600&auto=format&fit=crop",
    ],
    descripcion: "GNC de 5ta generación instalado en fábrica. Muy económico, service al día.",
  },
  {
    id: "8",
    slug: "peugeot-208-allure-2023",
    marca: "Peugeot",
    modelo: "208",
    version: "Allure 1.6",
    anio: 2023,
    precio: 21400000,
    km: 12300,
    combustible: "Nafta",
    caja: "Manual",
    color: "Rojo Elixir",
    provincia: "Buenos Aires",
    categoria: "Autos",
    destacado: false,
    etiqueta: "Nuevo ingreso",
    verificado: true,
    vendedor: { nombre: "Peugeot Sur", tipo: "Concesionaria", rating: 4.6 },
    imagenes: [
      "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=1600&auto=format&fit=crop",
    ],
    descripcion: "Full full, cámara de retroceso, i-Cockpit digital. Impecable.",
  },
];

export const marcas = Array.from(new Set(vehicles.map((v) => v.marca))).sort();
export const provincias = Array.from(new Set(vehicles.map((v) => v.provincia))).sort();
export const categorias = [
  { nombre: "Autos" as const, icono: "car" },
  { nombre: "SUV" as const, icono: "suv" },
  { nombre: "Camionetas" as const, icono: "truck" },
  { nombre: "Motos" as const, icono: "bike" },
  { nombre: "Utilitarios" as const, icono: "van" },
  { nombre: "Comerciales" as const, icono: "comercial" },
];