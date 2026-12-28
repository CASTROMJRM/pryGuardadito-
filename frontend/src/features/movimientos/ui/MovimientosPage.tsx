import { Plus } from 'lucide-react'
import { useState } from 'react'
import { formatoMXN } from '../../../core/utils/formatoMXN'
import Button from '../../../shared/ui/Button'
import Card from '../../../shared/ui/Card'
import { useFiltroMovimientos } from '../logic/useFiltroMovimientos'
import type { FiltroTipo } from '../logic/useFiltroMovimientos'
import { useMovimientos } from '../logic/useMovimientos'
import FiltrosMovimientos from './FiltrosMovimientos'
import MovementRow from './MovementRow'
import SinResultados from './SinResultados'

export default function MovimientosPage() {
  const { movimientos, hoy, abrirFormulario } = useMovimientos()
  const [busqueda, setBusqueda] = useState('')
  const [tipo, setTipo] = useState<FiltroTipo>('todos')
  const { filtrados, totalGastos, totalIngresos } = useFiltroMovimientos(movimientos, busqueda, tipo)
  const cantidad = `${filtrados.length} ${filtrados.length === 1 ? 'movimiento' : 'movimientos'}`

  function limpiarFiltros() {
    setBusqueda('')
    setTipo('todos')
  }

  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-lg font-bold text-tinta lg:text-2xl">Movimientos</h1>
        <Button icono={Plus} onClick={abrirFormulario}>
          Registrar movimiento
        </Button>
      </div>
      <FiltrosMovimientos busqueda={busqueda} tipo={tipo} onBuscar={setBusqueda} onCambiarTipo={setTipo} />
      <p className="text-sm tabular-nums text-texto-suave" aria-live="polite">
        {cantidad} · {formatoMXN(totalGastos)} gastos · {formatoMXN(totalIngresos)} ingresos
      </p>
      <Card>
        {filtrados.length > 0 ? (
          <ul className="-my-2.5">
            {filtrados.map((m) => (
              <MovementRow key={m.id} movimiento={m} hoy={hoy} />
            ))}
          </ul>
        ) : (
          <SinResultados busqueda={busqueda} onLimpiar={limpiarFiltros} />
        )}
      </Card>
    </>
  )
}
