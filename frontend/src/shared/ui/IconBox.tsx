import type { LucideIcon } from 'lucide-react'

interface Props {
  icono: LucideIcon
  /** Color del icono (clase text-*) */
  className?: string
  tamano?: 'sm' | 'md'
}

export default function IconBox({ icono: Icono, className = 'text-tinta', tamano = 'md' }: Props) {
  const caja = tamano === 'sm' ? 'size-7' : 'size-9'
  return (
    <span
      className={`grid ${caja} shrink-0 place-items-center rounded-md bg-gris-100 ${className}`}
      aria-hidden="true"
    >
      <Icono size={tamano === 'sm' ? 15 : 18} strokeWidth={1.75} />
    </span>
  )
}
