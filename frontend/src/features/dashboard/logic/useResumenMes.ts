import { useState } from 'react'
import { obtenerPeriodoInicial, obtenerResumen } from '../data/resumen.service'

/** Periodo seleccionado, navegación entre meses y resumen de ese mes. */
export function useResumenMes() {
  const [periodo, setPeriodo] = useState(obtenerPeriodoInicial)
  const resumen = obtenerResumen(periodo.anio, periodo.mes)
  const hayMovimientos = resumen !== null && resumen.movimientos.length > 0

  function cambiarMes(delta: number) {
    setPeriodo(({ anio, mes }) => {
      const fecha = new Date(anio, mes + delta, 1)
      return { anio: fecha.getFullYear(), mes: fecha.getMonth() }
    })
  }

  return { periodo, cambiarMes, resumen, hayMovimientos }
}
