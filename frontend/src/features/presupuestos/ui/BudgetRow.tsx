import type { Presupuesto } from '../../../shared/types/finanzas'
import { formatoMXN } from '../../../core/utils/formatoMXN'
import { estadoPresupuesto, porcentajeUso } from '../logic/calculo'

const ESTILOS = {
  normal: { barra: 'bg-tinta', texto: 'text-texto-suave' },
  cerca: { barra: 'bg-acento', texto: 'text-acento' },
  excedido: { barra: 'bg-gasto', texto: 'text-gasto' },
}

interface Props {
  presupuesto: Presupuesto
}

export default function BudgetRow({ presupuesto }: Props) {
  const { categoria, usado, limite } = presupuesto
  const porcentaje = porcentajeUso(usado, limite)
  const { barra, texto } = ESTILOS[estadoPresupuesto(porcentaje)]
  const diferencia = limite - usado
  const detalle = diferencia >= 0 ? `te quedan ${formatoMXN(diferencia)}` : `${formatoMXN(-diferencia)} de más`

  return (
    <li>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-sm font-medium text-tinta">{categoria}</span>
        <span className="text-sm tabular-nums">
          <span className="font-semibold text-tinta">{formatoMXN(usado)}</span>
          <span className="text-xs text-texto-suave"> / {formatoMXN(limite)}</span>
        </span>
      </div>
      <div
        role="progressbar"
        aria-label={`Uso del presupuesto de ${categoria}`}
        aria-valuenow={Math.round(porcentaje)}
        aria-valuemin={0}
        aria-valuemax={100}
        className="mt-2 h-1.5 overflow-hidden rounded-full bg-gris-100"
      >
        <div className={`h-full rounded-full ${barra}`} style={{ width: `${Math.min(porcentaje, 100)}%` }} />
      </div>
      <p className={`mt-1.5 text-xs ${texto}`}>
        {Math.round(porcentaje)}% usado · {detalle}
      </p>
    </li>
  )
}
