import { ArrowDownLeft, ArrowUpRight } from 'lucide-react'
import type { Movimiento } from '../../../shared/types/finanzas'
import { fechaRelativa } from '../../../core/utils/fechas'
import { formatoMXN } from '../../../core/utils/formatoMXN'
import IconBox from '../../../shared/ui/IconBox'
import { iconoCategoria } from '../../../shared/ui/categoryIcons'

interface Props {
  movimiento: Movimiento
  /** Fecha ISO de referencia para "Hoy" / "Ayer" */
  hoy: string
  className?: string
}

export default function MovementRow({ movimiento, hoy, className = 'flex' }: Props) {
  const esIngreso = movimiento.tipo === 'ingreso'
  const Flecha = esIngreso ? ArrowUpRight : ArrowDownLeft

  return (
    <li className={`items-center gap-3 py-2.5 ${className}`}>
      <IconBox icono={iconoCategoria(movimiento.categoria)} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-tinta">{movimiento.descripcion || movimiento.categoria}</p>
        <p className="truncate text-xs text-texto-suave">
          {movimiento.categoria} · {fechaRelativa(movimiento.fecha, hoy)}
        </p>
      </div>
      <div className="text-right">
        <p className="text-sm font-semibold tabular-nums text-tinta">{formatoMXN(movimiento.monto)}</p>
        <p
          className={`inline-flex items-center gap-0.5 text-xs font-medium ${esIngreso ? 'text-ingreso' : 'text-gasto'}`}
        >
          <Flecha size={12} strokeWidth={2} aria-hidden="true" />
          {esIngreso ? 'Ingreso' : 'Gasto'}
        </p>
      </div>
    </li>
  )
}
