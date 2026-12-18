import { createContext } from 'react'
import type { Categoria, Movimiento } from '../../../shared/types/finanzas'
import type { DatosMovimiento, ResultadoValidacion } from './validarMovimiento'

export interface MovimientosContextValue {
  movimientos: Movimiento[]
  categorias: Categoria[]
  /** Fecha ISO de referencia para "Hoy" / "Ayer" */
  hoy: string
  /** Valida y, solo si todo está bien, agrega el movimiento limpio. */
  agregarMovimiento: (datos: DatosMovimiento) => ResultadoValidacion
  formularioAbierto: boolean
  abrirFormulario: () => void
  cerrarFormulario: () => void
}

export const MovimientosContext = createContext<MovimientosContextValue | null>(null)
