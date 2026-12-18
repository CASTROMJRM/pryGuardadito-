import { Search } from 'lucide-react'
import Button from '../../../shared/ui/Button'
import type { FiltroTipo } from '../logic/useFiltroMovimientos'

interface Props {
  busqueda: string
  tipo: FiltroTipo
  onBuscar: (texto: string) => void
  onCambiarTipo: (tipo: FiltroTipo) => void
}

const OPCIONES: { valor: FiltroTipo; texto: string }[] = [
  { valor: 'todos', texto: 'Todos' },
  { valor: 'ingreso', texto: 'Ingresos' },
  { valor: 'gasto', texto: 'Gastos' },
]

export default function FiltrosMovimientos({ busqueda, tipo, onBuscar, onCambiarTipo }: Props) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
      <label className="flex h-10 w-full items-center gap-2 rounded-md border border-borde bg-superficie px-3 text-texto-suave focus-within:border-primario lg:flex-1">
        <Search size={16} strokeWidth={1.75} aria-hidden="true" />
        <span className="sr-only">Buscar por descripción o categoría</span>
        <input
          type="search"
          value={busqueda}
          onChange={(e) => onBuscar(e.target.value)}
          placeholder="Buscar por descripción o categoría"
          className="w-full bg-transparent text-sm text-tinta outline-none placeholder:text-texto-suave"
        />
      </label>
      <div role="group" aria-label="Filtrar por tipo" className="flex gap-2">
        {OPCIONES.map(({ valor, texto }) => (
          <Button
            key={valor}
            variante={valor === tipo ? 'primaria' : 'secundaria'}
            aria-pressed={valor === tipo}
            onClick={() => onCambiarTipo(valor)}
            className="flex-1 lg:flex-none"
          >
            {texto}
          </Button>
        ))}
      </div>
    </div>
  )
}
