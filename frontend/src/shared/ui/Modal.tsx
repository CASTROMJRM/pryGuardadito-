import { useEffect, useId, useRef } from 'react'
import type { ReactNode } from 'react'

interface Props {
  titulo: string
  /** Se llama también al cerrar con Esc */
  onCerrar: () => void
  children: ReactNode
}

/** Ventana modal con <dialog> nativo. Se abre al montarse. */
export default function Modal({ titulo, onCerrar, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const idTitulo = useId()

  useEffect(() => {
    ref.current?.showModal()
  }, [])

  return (
    <dialog
      ref={ref}
      onClose={onCerrar}
      aria-labelledby={idTitulo}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-lg border border-borde bg-superficie p-5 text-tinta backdrop:bg-tinta/50"
    >
      <h2 id={idTitulo} className="mb-4 text-lg font-bold">
        {titulo}
      </h2>
      {children}
    </dialog>
  )
}
