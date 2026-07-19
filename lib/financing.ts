/**
 * Financing math for the installment calculator.
 * Uses the French amortization system (fixed installment), the standard
 * for consumer vehicle loans in Argentina.
 */
export type FinancingInput = {
  precioVehiculo: number;
  anticipo: number;
  cantidadCuotas: number;
  tasaAnualPct: number; // nominal annual rate, e.g. 45 for 45%
};

export type FinancingResult = {
  montoFinanciado: number;
  cuotaMensual: number;
  costoTotal: number;
  totalIntereses: number;
  tasaMensualPct: number;
};

export function calcularCuota({
  precioVehiculo,
  anticipo,
  cantidadCuotas,
  tasaAnualPct,
}: FinancingInput): FinancingResult {
  const montoFinanciado = Math.max(precioVehiculo - anticipo, 0);
  const tasaMensual = tasaAnualPct / 100 / 12;

  let cuotaMensual: number;
  if (tasaMensual === 0 || montoFinanciado === 0) {
    cuotaMensual = cantidadCuotas > 0 ? montoFinanciado / cantidadCuotas : 0;
  } else {
    const factor = Math.pow(1 + tasaMensual, cantidadCuotas);
    cuotaMensual = (montoFinanciado * (tasaMensual * factor)) / (factor - 1);
  }

  const costoTotal = cuotaMensual * cantidadCuotas + anticipo;
  const totalIntereses = costoTotal - precioVehiculo;

  return {
    montoFinanciado,
    cuotaMensual: Math.round(cuotaMensual),
    costoTotal: Math.round(costoTotal),
    totalIntereses: Math.round(Math.max(totalIntereses, 0)),
    tasaMensualPct: tasaMensual * 100,
  };
}

// Reference rate table — replace with your lender/API's live rate feed.
export const TASA_ANUAL_REFERENCIA = 48;
