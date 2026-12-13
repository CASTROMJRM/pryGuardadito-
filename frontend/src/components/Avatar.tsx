interface Props {
  nombre: string
}

export default function Avatar({ nombre }: Props) {
  return (
    <span
      className="grid size-9 shrink-0 place-items-center rounded-full bg-gris-100 text-sm font-semibold text-tinta"
      aria-hidden="true"
    >
      {nombre.charAt(0).toUpperCase()}
    </span>
  )
}
