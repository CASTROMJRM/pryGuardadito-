import { useId } from 'react'
import { Area, AreaChart, CartesianGrid, ReferenceDot, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { formatoMXN, formatoMXNCorto } from '../../../core/utils/formatoMXN'

export interface PuntoGrafica {
  dia: number
  valor: number
}

interface Props {
  datos: PuntoGrafica[]
  diasMes: number
  /** Abreviatura del mes para el tooltip (ej. "dic") */
  mesCorto: string
}

const TEXTO_EJE = { fontSize: 11, fill: 'var(--color-texto-suave)' }

export default function BalanceChart({ datos, diasMes, mesCorto }: Props) {
  const idGradiente = `degradado-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  const ticks = [1, 5, 10, 15, 20, 25, diasMes]
  const ultimo = datos[datos.length - 1]

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={datos} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id={idGradiente} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-primario)" stopOpacity={0.18} />
            <stop offset="100%" stopColor="var(--color-primario)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="var(--color-borde)" />
        <XAxis
          dataKey="dia"
          type="number"
          domain={[1, diasMes]}
          ticks={ticks}
          tickLine={false}
          axisLine={false}
          tick={TEXTO_EJE}
        />
        <YAxis
          width={44}
          tickCount={5}
          domain={[(min: number) => Math.min(0, min), 'auto']}
          tickFormatter={formatoMXNCorto}
          tickLine={false}
          axisLine={false}
          tick={TEXTO_EJE}
        />
        <Tooltip
          cursor={{ stroke: 'var(--color-borde)' }}
          content={({ active, payload, label }) =>
            active && payload?.length ? (
              <div className="rounded-md bg-tinta px-2.5 py-1.5 text-xs text-superficie shadow-lg">
                <p className="opacity-70">
                  {label} {mesCorto}
                </p>
                <p className="font-semibold tabular-nums">{formatoMXN(Number(payload[0].value))}</p>
              </div>
            ) : null
          }
        />
        <Area
          type="linear"
          dataKey="valor"
          stroke="var(--color-primario)"
          strokeWidth={2}
          fill={`url(#${idGradiente})`}
          activeDot={{ r: 4, fill: 'var(--color-superficie)', stroke: 'var(--color-primario)', strokeWidth: 2 }}
        />
        {ultimo && (
          <ReferenceDot
            x={ultimo.dia}
            y={ultimo.valor}
            r={4}
            fill="var(--color-superficie)"
            stroke="var(--color-primario)"
            strokeWidth={2}
          />
        )}
      </AreaChart>
    </ResponsiveContainer>
  )
}
