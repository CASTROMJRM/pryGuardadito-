import type { LucideIcon } from 'lucide-react'

interface Props {
  icono: LucideIcon
  texto: string
  href: string
  activo?: boolean
  variante?: 'lateral' | 'inferior'
}

export default function NavItem({ icono: Icono, texto, href, activo = false, variante = 'lateral' }: Props) {
  const actual = activo ? 'page' : undefined

  if (variante === 'inferior') {
    return (
      <a
        href={href}
        aria-current={actual}
        className={`flex flex-1 flex-col items-center gap-1 py-2 text-[11px] font-medium ${activo ? 'text-primario' : 'text-texto-suave'}`}
      >
        <Icono size={20} strokeWidth={1.75} aria-hidden="true" />
        {texto}
      </a>
    )
  }

  return (
    <a
      href={href}
      aria-current={actual}
      className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
        activo ? 'bg-gris-100 font-semibold text-tinta' : 'text-texto-suave hover:bg-gris-100 hover:text-tinta'
      }`}
    >
      <Icono size={18} strokeWidth={1.75} className={activo ? 'text-primario' : ''} aria-hidden="true" />
      {texto}
    </a>
  )
}
