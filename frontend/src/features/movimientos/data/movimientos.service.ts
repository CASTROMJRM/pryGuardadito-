import type { Categoria, Movimiento } from '../../../shared/types/finanzas'
import { CATEGORIAS, HOY, MOVIMIENTOS_DIC_2026 } from './movimientos.mock'

// Hoy lee del mock. En la Fase 3 llamará a /api/v1/movimientos y /api/v1/categorias.

export function obtenerMovimientos(): Movimiento[] {
  return MOVIMIENTOS_DIC_2026
}

export function obtenerCategorias(): Categoria[] {
  return CATEGORIAS
}

/** Fecha ISO de referencia para "Hoy" / "Ayer". */
export function obtenerHoy(): string {
  return HOY
}
