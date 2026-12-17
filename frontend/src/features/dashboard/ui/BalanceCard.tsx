import { useState } from 'react'
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react'
import BalanceChart from './BalanceChart'
import Card from '../../../shared/ui/Card'
import type { ResumenMes } from '../../../shared/types/finanzas'
import { diaDelMes, diasDelMes, mesCorto, nombreMes } from '../../../core/utils/fechas'
import { formatoMXN } from '../../../core/utils/formatoMXN'

type Vista = 'balance' | 'ingresos' | 'gastos'

const VISTAS: { id: Vista; texto: string }[] = [
  { id: 'balance', texto: 'Balance' },
  { id: 'ingresos', texto: 'Ingresos' },
  { id: 'gastos', texto: 'Gastos' },
]

export default function BalanceCard({ resumen }: { resumen: ResumenMes }) {
  const [vista, setVista] = useState<Vista>('balance')
  const datos = resumen.serie.map((p) => ({ dia: p.dia, valor: p[vista] }))
  const actual = datos[datos.length - 1]?.valor ?? 0
  const Flecha = actual >= 0 ? ArrowUpRight : ArrowDownLeft
  const dia = diaDelMes(resumen.hoy)

  return (
    <Card>
      <header className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold text-tinta lg:text-base">
          <span className="lg:hidden">Balance del mes</span>
          <span className="hidden lg:inline">Evolución del balance</span>
        </h2>
        <div role="tablist" aria-label="Serie de la gráfica" className="hidden gap-1 rounded-md bg-gris-100 p-1 lg:flex">
          {VISTAS.map((v) => (
            <button
              key={v.id}
              type="button"
              role="tab"
              aria-selected={vista === v.id}
              onClick={() => setVista(v.id)}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                vista === v.id ? 'bg-superficie text-tinta shadow-sm' : 'text-texto-suave hover:text-tinta'
              }`}
            >
              {v.texto}
            </button>
          ))}
        </div>
      </header>

      <div className="mt-3 flex flex-wrap items-baseline gap-x-2">
        <p className="text-2xl font-bold tabular-nums text-tinta lg:text-3xl">{formatoMXN(actual)}</p>
        <p className="flex items-center gap-1 text-xs text-texto-suave">
          <Flecha size={14} strokeWidth={1.75} className="text-primario" aria-hidden="true" />
          al {dia} <span className="lg:hidden">{mesCorto(resumen.mes)}</span>
          <span className="hidden lg:inline">de {nombreMes(resumen.mes)}</span>
        </p>
      </div>

      <div className="mt-4 h-36 lg:h-64">
        <BalanceChart datos={datos} diasMes={diasDelMes(resumen.anio, resumen.mes)} mesCorto={mesCorto(resumen.mes)} />
      </div>
    </Card>
  )
}
