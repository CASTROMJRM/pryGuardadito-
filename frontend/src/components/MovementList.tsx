import type { Movimiento } from '../types/finanzas'
import Card from './Card'
import MovementRow from './MovementRow'

interface Props {
  movimientos: Movimiento[]
  hoy: string
  /** Cuántos movimientos se muestran en celular */
  maxMovil?: number
}

export default function MovementList({ movimientos, hoy, maxMovil = 4 }: Props) {
  return (
    <Card titulo="Movimientos recientes" accion="Ver todos">
      <ul className="-my-2.5">
        {movimientos.map((m, i) => (
          <MovementRow key={m.id} movimiento={m} hoy={hoy} className={i >= maxMovil ? 'hidden lg:flex' : 'flex'} />
        ))}
      </ul>
    </Card>
  )
}
