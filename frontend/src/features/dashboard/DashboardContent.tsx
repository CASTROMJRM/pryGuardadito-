import CategoryDonut from '../../components/CategoryDonut'
import Card from '../../components/Card'
import MovementList from '../../components/MovementList'
import StatCard from '../../components/StatCard'
import type { ResumenMes } from '../../types/finanzas'
import { capitalizar, nombreMes } from '../../utils/fechas'
import BalanceCard from './BalanceCard'
import BudgetsCard from './BudgetsCard'

export default function DashboardContent({ resumen }: { resumen: ResumenMes }) {
  const mes = capitalizar(nombreMes(resumen.mes))
  const pctGasto = resumen.ingresos > 0 ? Math.round((resumen.gastos / resumen.ingresos) * 100) : 0
  const detalleIngresos = `${resumen.numIngresos} ${resumen.numIngresos === 1 ? 'movimiento' : 'movimientos'}`

  return (
    <>
      {/* Escritorio: fila de 3 tarjetas */}
      <section aria-label="Totales del mes" className="hidden gap-4 lg:grid lg:grid-cols-3">
        <StatCard tipo="ingresos" subtitulo={mes} monto={resumen.ingresos} detalle={detalleIngresos} datos={resumen.serie.map((p) => p.ingresos)} />
        <StatCard tipo="gastos" subtitulo={mes} monto={resumen.gastos} detalle={`${pctGasto}% del ingreso`} datos={resumen.serie.map((p) => p.gastos)} />
        <StatCard tipo="balance" subtitulo={mes} monto={resumen.balance} detalle="Ingresos − gastos" datos={resumen.serie.map((p) => p.balance)} />
      </section>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-5">
        <div className="flex min-w-0 flex-col gap-4">
          <BalanceCard resumen={resumen} />
          {/* Móvil: mosaicos de ingresos y gastos */}
          <section aria-label="Totales del mes" className="grid grid-cols-2 gap-3 lg:hidden">
            <StatCard tipo="ingresos" monto={resumen.ingresos} compacto />
            <StatCard tipo="gastos" monto={resumen.gastos} compacto />
          </section>
        </div>
        <MovementList movimientos={resumen.movimientos} hoy={resumen.hoy} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
        <Card titulo="Gastos por categoría" accion="Ver detalle">
          <CategoryDonut datos={resumen.gastosPorCategoria} />
        </Card>
        <BudgetsCard presupuestos={resumen.presupuestos} />
      </div>
    </>
  )
}
