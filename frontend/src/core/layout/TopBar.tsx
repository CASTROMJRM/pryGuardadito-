import { Bell, ChevronDown, Search } from 'lucide-react'
import Avatar from '../../shared/ui/Avatar'

interface Props {
  usuario: string
}

export default function TopBar({ usuario }: Props) {
  return (
    <header className="hidden h-16 items-center justify-between gap-4 px-8 pt-4 lg:flex">
      <label className="flex h-10 w-full max-w-xs items-center gap-2 rounded-md border border-borde bg-superficie px-3 text-texto-suave focus-within:border-primario">
        <Search size={16} strokeWidth={1.75} aria-hidden="true" />
        <span className="sr-only">Buscar movimientos</span>
        <input
          type="search"
          placeholder="Buscar movimientos"
          className="w-full bg-transparent text-sm text-tinta outline-none placeholder:text-texto-suave"
        />
      </label>
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Notificaciones"
          className="grid size-10 place-items-center rounded-md border border-borde bg-superficie text-tinta hover:bg-gris-100"
        >
          <Bell size={18} strokeWidth={1.75} />
        </button>
        <button type="button" className="flex items-center gap-2 rounded-md px-2 py-1 hover:bg-gris-100">
          <Avatar nombre={usuario} />
          <span className="text-sm font-medium text-tinta">{usuario}</span>
          <ChevronDown size={16} strokeWidth={1.75} className="text-texto-suave" aria-hidden="true" />
        </button>
      </div>
    </header>
  )
}
