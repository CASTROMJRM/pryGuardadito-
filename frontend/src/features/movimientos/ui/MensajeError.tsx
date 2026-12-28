interface Props {
  /** id que el control referencia con aria-describedby */
  id: string
  mensaje?: string
}

/** Mensaje de error debajo de un campo; no dibuja nada si no hay error. */
export default function MensajeError({ id, mensaje }: Props) {
  if (!mensaje) return null
  return (
    <p id={id} className="text-xs font-medium text-gasto">
      {mensaje}
    </p>
  )
}
