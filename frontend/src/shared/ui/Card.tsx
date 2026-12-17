import type { ReactNode } from 'react'

interface Props {
  titulo?: string
  /** Texto del enlace a la derecha del título (ej. "Ver todos") */
  accion?: string
  /** Si se indica, la acción es un enlace a esa ruta (ej. "#/movimientos") */
  accionHref?: string
  children: ReactNode
  className?: string
}

const ACCION = 'text-xs font-semibold text-primario hover:underline'

export default function Card({ titulo, accion, accionHref, children, className = '' }: Props) {
  return (
    <section className={`rounded-lg border border-borde bg-superficie p-4 lg:p-5 ${className}`}>
      {titulo && (
        <header className="mb-4 flex items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-tinta lg:text-base">{titulo}</h2>
          {accion &&
            (accionHref ? (
              <a href={accionHref} className={ACCION}>
                {accion}
              </a>
            ) : (
              <button type="button" className={ACCION}>
                {accion}
              </button>
            ))}
        </header>
      )}
      {children}
    </section>
  )
}
