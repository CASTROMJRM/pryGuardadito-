import { ArrowLeftRight, LayoutDashboard, LogOut, Tag, Target, User, Wallet } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import NavItem from './NavItem'

interface Item {
  icono: LucideIcon
  texto: string
}

const MENU: Item[] = [
  { icono: LayoutDashboard, texto: 'Inicio' },
  { icono: ArrowLeftRight, texto: 'Movimientos' },
  { icono: Target, texto: 'Presupuestos' },
  { icono: Tag, texto: 'Categorías' },
]

const CUENTA: Item[] = [
  { icono: User, texto: 'Perfil' },
  { icono: LogOut, texto: 'Cerrar sesión' },
]

function Grupo({ titulo, items, activo }: { titulo: string; items: Item[]; activo: string }) {
  return (
    <nav aria-label={titulo} className="mb-6">
      <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-texto-suave">{titulo}</p>
      <ul className="flex flex-col gap-1">
        {items.map((item) => (
          <li key={item.texto}>
            <NavItem icono={item.icono} texto={item.texto} activo={item.texto === activo} />
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default function Sidebar({ activo = 'Inicio' }: { activo?: string }) {
  return (
    <aside className="fixed inset-y-0 left-0 hidden w-60 flex-col border-r border-borde bg-superficie px-4 py-6 lg:flex">
      <div className="mb-8 flex items-center gap-2.5 px-2">
        <span className="grid size-8 place-items-center rounded-md bg-primario text-superficie" aria-hidden="true">
          <Wallet size={18} strokeWidth={1.75} />
        </span>
        <span className="text-lg font-bold text-tinta">Guardadito</span>
      </div>
      <Grupo titulo="Menú" items={MENU} activo={activo} />
      <Grupo titulo="Cuenta" items={CUENTA} activo={activo} />
    </aside>
  )
}
