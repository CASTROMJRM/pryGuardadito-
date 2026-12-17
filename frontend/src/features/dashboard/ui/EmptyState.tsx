import { Plus, Wallet } from 'lucide-react'
import Button from '../../../shared/ui/Button'
import { nombreMes } from '../../../core/utils/fechas'

interface Props {
  mes: number
  onRegistrar?: () => void
}

export default function EmptyState({ mes, onRegistrar }: Props) {
  return (
    <section className="flex flex-col items-center rounded-lg border border-borde bg-superficie px-6 py-14 text-center">
      <span className="grid size-14 place-items-center rounded-lg bg-gris-100 text-texto-suave" aria-hidden="true">
        <Wallet size={26} strokeWidth={1.75} />
      </span>
      <h2 className="mt-4 text-lg font-semibold text-tinta">Aún no hay movimientos en {nombreMes(mes)}</h2>
      <p className="mt-1 max-w-sm text-sm text-texto-suave">
        Registra tu primer ingreso o gasto y aquí verás tu balance, tus gastos por categoría y el avance de tus
        presupuestos.
      </p>
      <Button icono={Plus} className="mt-6" onClick={onRegistrar}>
        Registrar movimiento
      </Button>
    </section>
  )
}
