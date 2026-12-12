import { AlertTriangle } from 'lucide-react'

interface Props {
  tipo: 'cerca' | 'excedido'
  categoria: string
}

export default function BudgetAlert({ tipo, categoria }: Props) {
  const cerca = tipo === 'cerca'
  return (
    <p
      role="status"
      className={`flex items-center gap-2 rounded-md px-3 py-2 text-xs font-medium text-tinta ${cerca ? 'bg-acento-suave' : 'bg-gasto-suave'}`}
    >
      <AlertTriangle size={16} strokeWidth={1.75} className={`shrink-0 ${cerca ? 'text-acento' : 'text-gasto'}`} aria-hidden="true" />
      {cerca ? `${categoria} pasó el 80% de su presupuesto` : `${categoria} excedió su presupuesto`}
    </p>
  )
}
