import { ArrowDownLeft, ArrowUpRight, Wallet } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Line, LineChart, ResponsiveContainer, YAxis } from 'recharts'
import IconBox from './IconBox'
import { formatoMXN } from '../../core/utils/formatoMXN'

export type TipoStat = 'ingresos' | 'gastos' | 'balance'

const CONFIG: Record<TipoStat, { titulo: string; icono: LucideIcon; color: string; trazo: string }> = {
  ingresos: { titulo: 'Ingresos', icono: ArrowUpRight, color: 'text-ingreso', trazo: 'var(--color-ingreso)' },
  gastos: { titulo: 'Gastos', icono: ArrowDownLeft, color: 'text-gasto', trazo: 'var(--color-gasto)' },
  balance: { titulo: 'Balance', icono: Wallet, color: 'text-primario', trazo: 'var(--color-primario)' },
}

interface Props {
  tipo: TipoStat
  monto: number
  /** Texto inferior derecho (ej. "2 movimientos") */
  detalle?: string
  subtitulo?: string
  /** Valores de la sparkline */
  datos?: number[]
  /** Versión móvil: sin sparkline ni detalle */
  compacto?: boolean
}

export default function StatCard({ tipo, monto, detalle, subtitulo, datos = [], compacto = false }: Props) {
  const { titulo, icono, color, trazo } = CONFIG[tipo]
  const puntos = datos.map((valor, i) => ({ i, valor }))

  return (
    <article className="rounded-lg border border-borde bg-superficie p-4 lg:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <IconBox icono={icono} className={compacto ? color : 'text-tinta'} tamano={compacto ? 'sm' : 'md'} />
          <div>
            <h2 className="text-sm font-medium text-tinta">{titulo}</h2>
            {!compacto && subtitulo && <p className="text-xs text-texto-suave">{subtitulo}</p>}
          </div>
        </div>
        {!compacto && puntos.length > 1 && (
          <div className="h-8 w-24" aria-hidden="true">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={puntos} margin={{ top: 2, right: 2, bottom: 2, left: 2 }}>
                <YAxis hide domain={['dataMin', 'dataMax']} />
                <Line
                  type="linear"
                  dataKey="valor"
                  stroke={trazo}
                  strokeWidth={1.5}
                  dot={false}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
      <div className={`flex items-end justify-between gap-2 ${compacto ? 'mt-3' : 'mt-4'}`}>
        <p className={`font-bold tabular-nums text-tinta ${compacto ? 'text-lg' : 'text-2xl'}`}>
          {formatoMXN(monto)}
        </p>
        {!compacto && detalle && <p className={`text-xs font-medium ${color}`}>{detalle}</p>}
      </div>
    </article>
  )
}
