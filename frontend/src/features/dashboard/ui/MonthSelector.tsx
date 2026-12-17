import { ChevronLeft, ChevronRight } from 'lucide-react'
import { capitalizar, nombreMes } from '../../../core/utils/fechas'

interface Props {
  anio: number
  mes: number
  onCambiar: (delta: number) => void
  className?: string
}

const BOTON = 'grid size-8 place-items-center rounded-md text-tinta hover:bg-gris-100'

export default function MonthSelector({ anio, mes, onCambiar, className = '' }: Props) {
  return (
    <div
      className={`flex h-10 items-center justify-between gap-1 rounded-md border border-borde bg-superficie px-1 ${className}`}
    >
      <button type="button" aria-label="Mes anterior" onClick={() => onCambiar(-1)} className={BOTON}>
        <ChevronLeft size={16} strokeWidth={1.75} />
      </button>
      <span className="px-2 text-sm font-medium text-tinta" aria-live="polite">
        {capitalizar(nombreMes(mes))} {anio}
      </span>
      <button type="button" aria-label="Mes siguiente" onClick={() => onCambiar(1)} className={BOTON}>
        <ChevronRight size={16} strokeWidth={1.75} />
      </button>
    </div>
  )
}
