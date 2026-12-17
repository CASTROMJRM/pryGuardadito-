import type { Movimiento } from '../../../shared/types/finanzas'
import Card from '../../../shared/ui/Card'
import MovementRow from './MovementRow'
import { RUTAS } from '../../../core/router/rutas'

interface Props {
  movimientos: Movimiento[]
  hoy: string
  /** Cuántos movimientos se muestran en celular */
  maxMovil?: number
}

export default function MovementList({ movimientos, hoy, maxMovil = 4 }: Props) {
  return (
    <Card titulo="Movimientos recientes" accion="Ver todos" accionHref={RUTAS.movimientos.hash}>
      <ul className="-my-2.5">
        {movimientos.map((m, i) => (
          <MovementRow key={m.id} movimiento={m} hoy={hoy} className={i >= maxMovil ? 'hidden lg:flex' : 'flex'} />
        ))}
      </ul>
    </Card>
  )
}
