import { ArrowLeftRight, LayoutDashboard, Plus, Tag, Target } from 'lucide-react'
import NavItem from './NavItem'

interface Props {
  activo?: string
  onRegistrar?: () => void
}

export default function BottomNav({ activo = 'Inicio', onRegistrar }: Props) {
  return (
    <nav
      aria-label="Navegación principal"
      className="fixed inset-x-0 bottom-0 z-10 border-t border-borde bg-superficie pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="mx-auto flex max-w-md items-end px-2">
        <li className="flex flex-1">
          <NavItem variante="inferior" icono={LayoutDashboard} texto="Inicio" activo={activo === 'Inicio'} />
        </li>
        <li className="flex flex-1">
          <NavItem variante="inferior" icono={ArrowLeftRight} texto="Movimientos" activo={activo === 'Movimientos'} />
        </li>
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
        <li className="flex flex-1">
          <NavItem variante="inferior" icono={Target} texto="Presupuestos" activo={activo === 'Presupuestos'} />
        </li>
        <li className="flex flex-1">
          <NavItem variante="inferior" icono={Tag} texto="Categorías" activo={activo === 'Categorías'} />
        </li>
      </ul>
    </nav>
  )
}
