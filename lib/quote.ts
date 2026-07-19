/**
 * Cotizador de vehículos.
 *
 * Flujo real recomendado:
 * 1. `obtenerValorMercado()` debería llamar a un endpoint propio (Supabase Edge
 *    Function o API route) que consulte precios publicados en Mercado Libre
 *    Autos para marca+modelo+versión+año similares y devuelva el promedio.
 *    Mercado Libre no expone esto como API pública de "precio de mercado", así
 *    que en producción esto normalmente se resuelve scrapeando/consultando
 *    publicaciones activas de ML Autos y promediando, o usando un dataset
 *    propio actualizado periódicamente.
 * 2. Por ahora esta función usa una tabla de referencia local (mock) para que
 *    el flujo completo del producto funcione de punta a punta.
 * 3. `calcularCotizacion()` aplica el ajuste de -20% (castigo estándar de
 *    plataformas de compra directa frente al valor de mercado) más ajustes
 *    por kilometraje y estado.
 */

export type QuoteInput = {
  marca: string;
  modelo: string;
  version: string;
  anio: number;
  combustible: string;
  km: number;
  estado: "excelente" | "bueno" | "regular";
};

export type QuoteResult = {
  valorMercadoEstimado: number;
  ajusteKmPct: number;
  ajusteEstadoPct: number;
  ofertaAutoLink: number;
  descuentoAplicadoPct: number;
};

// Precio de referencia 0km/base por segmento (mock — reemplazar por fuente real).
const PRECIO_BASE_POR_ANTIGUEDAD: Record<string, number> = {
  default: 20000000,
};

function inferirPrecioBase(marca: string, modelo: string): number {
  const key = `${marca}-${modelo}`.toLowerCase();
  const tabla: Record<string, number> = {
    "toyota-corolla": 32000000,
    "toyota-hilux": 45000000,
    "volkswagen-taos": 36000000,
    "volkswagen-golf": 27000000,
    "ford-ranger": 48000000,
    "chevrolet-tracker": 29000000,
    "fiat-cronos": 19500000,
    "peugeot-208": 24000000,
    "renault-kangoo": 16500000,
    "honda-cb": 9800000,
  };
  const found = Object.entries(tabla).find(([k]) => key.includes(k.split("-")[0]) && key.includes(k.split("-")[1]));
  return found ? found[1] : PRECIO_BASE_POR_ANTIGUEDAD.default;
}

export async function obtenerValorMercado(input: QuoteInput): Promise<number> {
  // TODO(backend): reemplazar por fetch a tu API interna que consulte
  // publicaciones comparables en Mercado Libre Autos, ej:
  //   const res = await fetch(`/api/valor-mercado?${new URLSearchParams({...})}`);
  //   return (await res.json()).valorPromedio;
  const base = inferirPrecioBase(input.marca, input.modelo);
  const anioActual = new Date().getFullYear();
  const antiguedad = Math.max(anioActual - input.anio, 0);
  const depreciacionAnual = 0.09; // ~9% anual, aproximación de mercado AR
  const valor = base * Math.pow(1 - depreciacionAnual, antiguedad);
  return Math.round(valor / 10000) * 10000;
}

export async function calcularCotizacion(input: QuoteInput): Promise<QuoteResult> {
  const valorMercadoEstimado = await obtenerValorMercado(input);

  const kmEsperadoPorAnio = 12000;
  const anioActual = new Date().getFullYear();
  const antiguedad = Math.max(anioActual - input.anio, 1);
  const kmEsperado = kmEsperadoPorAnio * antiguedad;
  const diferenciaKm = input.km - kmEsperado;
  const ajusteKmPct = Math.max(Math.min(-diferenciaKm / kmEsperado / 4, 0.05), -0.1) * 100;

  const ajusteEstadoMap = { excelente: 0, bueno: -4, regular: -9 };
  const ajusteEstadoPct = ajusteEstadoMap[input.estado];

  const descuentoAplicadoPct = -20; // política estándar: valor de mercado -20%

  const factorTotal =
    1 + (ajusteKmPct + ajusteEstadoPct + descuentoAplicadoPct) / 100;

  const ofertaAutoLink = Math.round((valorMercadoEstimado * factorTotal) / 10000) * 10000;

  return {
    valorMercadoEstimado,
    ajusteKmPct: Math.round(ajusteKmPct * 10) / 10,
    ajusteEstadoPct,
    ofertaAutoLink: Math.max(ofertaAutoLink, 0),
    descuentoAplicadoPct,
  };
}
