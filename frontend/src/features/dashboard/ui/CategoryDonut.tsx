import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts'
import type { GastoCategoria } from '../../../shared/types/finanzas'
import { formatoMXN } from '../../../core/utils/formatoMXN'
import { iconoCategoria } from '../../../shared/ui/categoryIcons'

const COLORES = [
  'var(--color-grafica-1)',
  'var(--color-grafica-2)',
  'var(--color-grafica-3)',
  'var(--color-grafica-4)',
  'var(--color-grafica-5)',
]

interface Props {
  datos: GastoCategoria[]
}

export default function CategoryDonut({ datos }: Props) {
  const total = datos.reduce((suma, d) => suma + d.monto, 0)

  return (
    <div className="flex items-center gap-5 lg:gap-6">
      <div className="relative size-32 shrink-0 lg:size-40">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={datos}
              dataKey="monto"
              nameKey="categoria"
              innerRadius="72%"
              outerRadius="100%"
              startAngle={90}
              endAngle={-270}
              stroke="var(--color-superficie)"
              strokeWidth={2}
              isAnimationActive={false}
            >
              {datos.map((d, i) => (
                <Cell key={d.categoria} fill={COLORES[i % COLORES.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 grid place-content-center text-center">
          <p className="text-sm font-bold tabular-nums text-tinta lg:text-base">{formatoMXN(total)}</p>
          <p className="text-[11px] text-texto-suave">gastado</p>
        </div>
      </div>

      <ul className="flex min-w-0 flex-1 flex-col gap-2.5">
        {datos.map((d, i) => {
          const Icono = iconoCategoria(d.categoria)
          const porcentaje = total > 0 ? Math.round((d.monto / total) * 100) : 0
          return (
            <li key={d.categoria} className="flex items-center gap-2 text-sm">
              <span
                className="size-2.5 shrink-0 rounded-sm"
                style={{ backgroundColor: COLORES[i % COLORES.length] }}
                aria-hidden="true"
              />
              <Icono size={14} strokeWidth={1.75} className="hidden shrink-0 text-texto-suave sm:block" aria-hidden="true" />
              <span className="flex-1 truncate text-tinta">{d.categoria}</span>
              <span className="w-9 text-right text-xs tabular-nums text-texto-suave">{porcentaje}%</span>
              <span className="hidden w-20 text-right font-semibold tabular-nums text-tinta lg:inline">
                {formatoMXN(d.monto)}
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
