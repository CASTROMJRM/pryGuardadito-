import { User, Wallet } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { RUTAS, RUTAS_MENU } from '../router/rutas'
import type { IdRuta } from '../router/rutas'
import { useRuta } from '../router/useRuta'
import NavItem from './NavItem'

interface Item {
  id?: IdRuta
  icono: LucideIcon
  texto: string
  href: string
}

const MENU: Item[] = RUTAS_MENU.map(({ id, icono, texto, hash }) => ({ id, icono, texto, href: hash }))

const CUENTA: Item[] = [
  // Perfil aún no tiene vista propia.
  { icono: User, texto: 'Perfil', href: '#' },
  { icono: RUTAS.login.icono, texto: 'Cerrar sesión', href: RUTAS.login.hash },
]

function Grupo({ titulo, items, activo }: { titulo: string; items: Item[]; activo: IdRuta }) {
  return (
    <nav aria-label={titulo} className="mb-6">
      <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-texto-suave">{titulo}</p>
      <ul className="flex flex-col gap-1">
        {items.map((item) => (
          <li key={item.texto}>
            <NavItem icono={item.icono} texto={item.texto} href={item.href} activo={item.id === activo} />
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default function Sidebar() {
  const ruta = useRuta()

  return (
    <aside className="fixed inset-y-0 left-0 hidden w-60 flex-col border-r border-borde bg-superficie px-4 py-6 lg:flex">
      <div className="mb-8 flex items-center gap-2.5 px-2">
        <span className="grid size-8 place-items-center rounded-md bg-primario text-superficie" aria-hidden="true">
          <Wallet size={18} strokeWidth={1.75} />
        </span>
        <span className="text-lg font-bold text-tinta">Guardadito</span>
      </div>
      <Grupo titulo="Menú" items={MENU} activo={ruta.id} />
      <Grupo titulo="Cuenta" items={CUENTA} activo={ruta.id} />
    </aside>
  )
}
