import BudgetAlert from '../../components/BudgetAlert'
import BudgetRow from '../../components/BudgetRow'
import Card from '../../components/Card'
import type { Presupuesto } from '../../types/finanzas'
import { estadoPresupuesto, porcentajeUso } from '../../utils/presupuestos'

export default function BudgetsCard({ presupuestos }: { presupuestos: Presupuesto[] }) {
  const avisos = presupuestos
    .map((p) => ({ categoria: p.categoria, estado: estadoPresupuesto(porcentajeUso(p.usado, p.limite)) }))
    .filter((a) => a.estado !== 'normal')

  return (
    <Card titulo="Presupuestos" accion="Administrar">
      {avisos.length > 0 && (
        <div className="mb-4 flex flex-col gap-2">
          {avisos.map((a) => (
            <BudgetAlert key={a.categoria} categoria={a.categoria} tipo={a.estado === 'cerca' ? 'cerca' : 'excedido'} />
          ))}
        </div>
      )}
      {presupuestos.length > 0 ? (
        <ul className="flex flex-col gap-4">
          {presupuestos.map((p) => (
            <BudgetRow key={p.id} presupuesto={p} />
          ))}
        </ul>
      ) : (
        <p className="text-sm text-texto-suave">Aún no defines presupuestos para este mes.</p>
      )}
    </Card>
  )
}
