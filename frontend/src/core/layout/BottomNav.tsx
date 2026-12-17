import { Plus } from 'lucide-react'
import { RUTAS_MENU } from '../router/rutas'
import type { Ruta } from '../router/rutas'
import { useRuta } from '../router/useRuta'
import NavItem from './NavItem'

interface Props {
  onRegistrar?: () => void
}

// El botón de registrar va al centro: 2 rutas a cada lado.
const IZQUIERDA = RUTAS_MENU.slice(0, 2)
const DERECHA = RUTAS_MENU.slice(2)

export default function BottomNav({ onRegistrar }: Props) {
  const actual = useRuta()

  const item = (ruta: Ruta) => (
    <li key={ruta.id} className="flex flex-1">
      <NavItem
        variante="inferior"
        icono={ruta.icono}
        texto={ruta.texto}
        href={ruta.hash}
        activo={ruta.id === actual.id}
      />
    </li>
  )

  return (
    <nav
      aria-label="Navegación principal"
      className="fixed inset-x-0 bottom-0 z-10 border-t border-borde bg-superficie pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="mx-auto flex max-w-md items-end px-2">
        {IZQUIERDA.map(item)}
        <li className="flex flex-1 justify-center">
          <button
            type="button"
            aria-label="Registrar movimiento"
            onClick={onRegistrar}
            className="-mt-5 mb-2 grid size-12 place-items-center rounded-full bg-primario text-superficie shadow-lg ring-4 ring-fondo hover:bg-primario/90"
          >
            <Plus size={22} strokeWidth={2} />
          </button>
        </li>
        {DERECHA.map(item)}
      </ul>
    </nav>
  )
}
