import { useMemo } from 'react'
import type { Movimiento, TipoMovimiento } from '../../../shared/types/finanzas'

export type FiltroTipo = 'todos' | TipoMovimiento

/** "Súper" → "super": ignora mayúsculas y acentos. */
function normalizar(texto: string): string {
  return texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
}

function sumar(movimientos: Movimiento[], tipo: TipoMovimiento): number {
  return movimientos.reduce((total, m) => (m.tipo === tipo ? total + m.monto : total), 0)
}

/** Filtra por texto (descripción o categoría) y tipo; ordena del más reciente al más antiguo. */
export function useFiltroMovimientos(movimientos: Movimiento[], busqueda: string, tipo: FiltroTipo) {
  return useMemo(() => {
    const texto = normalizar(busqueda.trim())
    const filtrados = movimientos
      .filter((m) => tipo === 'todos' || m.tipo === tipo)
      .filter((m) => normalizar(m.descripcion).includes(texto) || normalizar(m.categoria).includes(texto))
      .sort((a, b) => b.fecha.localeCompare(a.fecha))

    return {
      filtrados,
      totalGastos: sumar(filtrados, 'gasto'),
      totalIngresos: sumar(filtrados, 'ingreso'),
    }
  }, [movimientos, busqueda, tipo])
}
