import type { ButtonHTMLAttributes, ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: 'primaria' | 'secundaria'
  icono?: LucideIcon
  children: ReactNode
}

const VARIANTES = {
  primaria: 'bg-primario text-superficie hover:bg-primario/90',
  secundaria: 'border border-borde bg-superficie text-tinta hover:bg-gris-100',
}

export default function Button({
  variante = 'primaria',
  icono: Icono,
  children,
  className = '',
  type = 'button',
  ...resto
}: Props) {
  return (
    <button
      type={type}
      className={`inline-flex h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primario ${VARIANTES[variante]} ${className}`}
      {...resto}
    >
      {Icono && <Icono size={16} strokeWidth={2} aria-hidden="true" />}
      {children}
    </button>
  )
}
