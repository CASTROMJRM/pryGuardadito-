import type { ResumenMes } from '../../../shared/types/finanzas'
import { PERIODO_INICIAL, RESUMEN_DIC_2026, USUARIO } from './resumen.mock'

// Hoy lee del mock. En la Fase 3 llamará a GET /api/v1/resumen?mes=YYYY-MM.

export interface Periodo {
  anio: number
  /** Mes 0-11 */
  mes: number
}

export interface Usuario {
  nombre: string
}

/** Devuelve el resumen del mes o null si no hay datos (estado vacío). */
export function obtenerResumen(anio: number, mes: number): ResumenMes | null {
  return anio === RESUMEN_DIC_2026.anio && mes === RESUMEN_DIC_2026.mes ? RESUMEN_DIC_2026 : null
}

export function obtenerUsuario(): Usuario {
  return USUARIO
}

export function obtenerPeriodoInicial(): Periodo {
  return PERIODO_INICIAL
}
