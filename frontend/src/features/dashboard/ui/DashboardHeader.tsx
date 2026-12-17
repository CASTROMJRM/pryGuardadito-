import { Bell, Plus } from 'lucide-react'
import Avatar from '../../../shared/ui/Avatar'
import Button from '../../../shared/ui/Button'
import { nombreMes } from '../../../core/utils/fechas'
import MonthSelector from './MonthSelector'

interface Props {
  usuario: string
  anio: number
  mes: number
  onCambiarMes: (delta: number) => void
  onRegistrar?: () => void
}

export default function DashboardHeader({ usuario, anio, mes, onCambiarMes, onRegistrar }: Props) {
  const titulo = `Resumen de ${nombreMes(mes)}`

  return (
    <>
      {/* Móvil */}
      <div className="flex flex-col gap-3 lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Avatar nombre={usuario} />
            <div>
              <p className="text-xs text-texto-suave">Hola, {usuario}</p>
              <h1 className="text-lg font-bold text-tinta">{titulo}</h1>
            </div>
          </div>
          <button
            type="button"
            aria-label="Notificaciones"
            className="grid size-10 place-items-center rounded-md border border-borde bg-superficie text-tinta"
          >
            <Bell size={18} strokeWidth={1.75} />
          </button>
        </div>
        <MonthSelector anio={anio} mes={mes} onCambiar={onCambiarMes} className="w-full" />
      </div>

      {/* Escritorio */}
      <div className="hidden items-end justify-between gap-4 lg:flex">
        <div>
          <h1 className="text-2xl font-bold text-tinta">{titulo}</h1>
          <p className="text-sm text-texto-suave">Así van tus finanzas este mes</p>
        </div>
        <div className="flex items-center gap-3">
          <MonthSelector anio={anio} mes={mes} onCambiar={onCambiarMes} />
          <Button icono={Plus} onClick={onRegistrar}>
            Registrar movimiento
          </Button>
        </div>
      </div>
    </>
  )
}
