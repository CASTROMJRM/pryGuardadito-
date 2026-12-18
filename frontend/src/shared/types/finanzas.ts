export type TipoMovimiento = 'ingreso' | 'gasto'

export interface Movimiento {
  id: string
  descripcion: string
  categoria: string
  tipo: TipoMovimiento
  monto: number
  /** Fecha ISO (YYYY-MM-DD) */
  fecha: string
}

export interface Categoria {
  nombre: string
  /** Tipos de movimiento que admite */
  tipo: TipoMovimiento | 'ambos'
}

export interface GastoCategoria {
  categoria: string
  monto: number
}

export interface Presupuesto {
  id: string
  categoria: string
  usado: number
  limite: number
}

/** Totales acumulados del mes hasta ese día */
export interface PuntoDiario {
  dia: number
  ingresos: number
  gastos: number
  balance: number
}

export interface ResumenMes {
  anio: number
  /** Mes 0-11 */
  mes: number
  /** Fecha de referencia ISO para "Hoy" / "Ayer" */
  hoy: string
  ingresos: number
  gastos: number
  balance: number
  numIngresos: number
  serie: PuntoDiario[]
  movimientos: Movimiento[]
  gastosPorCategoria: GastoCategoria[]
  presupuestos: Presupuesto[]
}
