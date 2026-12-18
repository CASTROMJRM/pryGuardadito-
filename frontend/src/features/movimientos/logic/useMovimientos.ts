import { useContext } from 'react'
import { MovimientosContext } from './movimientosContext'

/** Movimientos y categorías compartidos. Requiere <MovimientosProvider>. */
export function useMovimientos() {
  const contexto = useContext(MovimientosContext)
  if (!contexto) throw new Error('useMovimientos debe usarse dentro de <MovimientosProvider>')
  return contexto
}
