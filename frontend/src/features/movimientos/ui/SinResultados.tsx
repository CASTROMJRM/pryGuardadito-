import { SearchX } from 'lucide-react'
import Button from '../../../shared/ui/Button'

interface Props {
  busqueda: string
  onLimpiar: () => void
}

/** Estado vacío cuando la búsqueda o el filtro de tipo no encuentran movimientos. */
export default function SinResultados({ busqueda, onLimpiar }: Props) {
  const texto = busqueda.trim()

  return (
    <div className="flex flex-col items-center py-10 text-center">
      <span className="grid size-12 place-items-center rounded-lg bg-gris-100 text-texto-suave" aria-hidden="true">
        <SearchX size={22} strokeWidth={1.75} />
      </span>
      <p className="mt-3 text-sm font-semibold text-tinta">
        {texto ? `No encontramos movimientos con “${texto}”` : 'No hay movimientos de este tipo'}
      </p>
      <p className="mt-1 max-w-xs text-sm text-texto-suave">Prueba con otra palabra o quita los filtros.</p>
      <Button variante="secundaria" className="mt-4" onClick={onLimpiar}>
        Limpiar filtros
      </Button>
    </div>
  )
}
