import type { PuntoDiario, ResumenMes } from '../../types/finanzas'

// Datos de ejemplo del diseño (diciembre 2026). Se reemplazan por la API.
export const USUARIO = { nombre: 'Castro' }
export const PERIODO_INICIAL = { anio: 2026, mes: 11 }

// Acumulados por día (1 al 12 de diciembre)
const INGRESOS_ACUMULADOS = [
  12500, 12500, 12500, 12500, 12500, 12500, 12500, 12500, 12500, 12500, 18500, 18500,
]
const GASTOS_ACUMULADOS = [
  5500, 5680, 5850, 6120, 6600, 6980, 7520, 8400, 9000, 9595.1, 9915.1, 11240.5,
]

const serie: PuntoDiario[] = GASTOS_ACUMULADOS.map((gastos, i) => {
  const ingresos = INGRESOS_ACUMULADOS[i]
  return { dia: i + 1, ingresos, gastos, balance: Math.round((ingresos - gastos) * 100) / 100 }
})

const diciembre2026: ResumenMes = {
  anio: 2026,
  mes: 11,
  hoy: '2026-12-12',
  ingresos: 18500,
  gastos: 11240.5,
  balance: 7259.5,
  numIngresos: 2,
  serie,
  movimientos: [
    { id: 'm1', descripcion: 'Súper semanal', categoria: 'Comida', tipo: 'gasto', monto: 1180.4, fecha: '2026-12-12' },
    { id: 'm2', descripcion: 'Uber al trabajo', categoria: 'Transporte', tipo: 'gasto', monto: 145, fecha: '2026-12-12' },
    { id: 'm3', descripcion: 'Cine con amigos', categoria: 'Ocio', tipo: 'gasto', monto: 320, fecha: '2026-12-11' },
    { id: 'm4', descripcion: 'Proyecto freelance', categoria: 'Ingreso extra', tipo: 'ingreso', monto: 6000, fecha: '2026-12-11' },
    { id: 'm5', descripcion: 'Renta', categoria: 'Hogar', tipo: 'gasto', monto: 5500, fecha: '2026-12-01' },
  ],
  gastosPorCategoria: [
    { categoria: 'Hogar', monto: 5500 },
    { categoria: 'Comida', monto: 3050.5 },
    { categoria: 'Transporte', monto: 1240 },
    { categoria: 'Ocio', monto: 950 },
    { categoria: 'Servicios', monto: 500 },
  ],
  presupuestos: [
    { id: 'p1', categoria: 'Comida', usado: 3050.5, limite: 3500 },
    { id: 'p2', categoria: 'Transporte', usado: 1240, limite: 2000 },
    { id: 'p3', categoria: 'Ocio', usado: 950, limite: 800 },
  ],
}

/** Devuelve el resumen del mes o null si no hay datos (estado vacío). */
export function obtenerResumen(anio: number, mes: number): ResumenMes | null {
  return anio === diciembre2026.anio && mes === diciembre2026.mes ? diciembre2026 : null
}
