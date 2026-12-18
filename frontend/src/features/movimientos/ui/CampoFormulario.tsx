import type { ReactNode } from 'react'

interface Props {
  etiqueta: string
  /** id del control que describe la etiqueta */
  htmlFor: string
  /** id del mensaje de error (para aria-describedby) */
  idError: string
  error?: string
  children: ReactNode
}

/** Etiqueta + control + mensaje de error debajo. */
export default function CampoFormulario({ etiqueta, htmlFor, idError, error, children }: Props) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-medium text-tinta">
        {etiqueta}
      </label>
      {children}
      {error && (
        <p id={idError} className="text-xs font-medium text-gasto">
          {error}
        </p>
      )}
    </div>
  )
}
