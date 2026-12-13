import { useState } from 'react'
import BottomNav from '../../components/BottomNav'
import Sidebar from '../../components/Sidebar'
import TopBar from '../../components/TopBar'
import DashboardContent from './DashboardContent'
import DashboardHeader from './DashboardHeader'
import EmptyState from './EmptyState'
import { PERIODO_INICIAL, USUARIO, obtenerResumen } from './mockData'

export default function Dashboard() {
  const [periodo, setPeriodo] = useState(PERIODO_INICIAL)
  const resumen = obtenerResumen(periodo.anio, periodo.mes)
  const hayMovimientos = resumen !== null && resumen.movimientos.length > 0

  function cambiarMes(delta: number) {
    setPeriodo(({ anio, mes }) => {
      const fecha = new Date(anio, mes + delta, 1)
      return { anio: fecha.getFullYear(), mes: fecha.getMonth() }
    })
  }

  // Pendiente: abrir el formulario de registro cuando exista.
  const registrarMovimiento = undefined

  return (
    <div className="min-h-screen bg-fondo text-tinta">
      <Sidebar activo="Inicio" />
      <div className="lg:pl-60">
        <TopBar usuario={USUARIO.nombre} />
        <main className="mx-auto flex max-w-300 flex-col gap-4 px-4 pt-5 pb-28 lg:gap-5 lg:px-8 lg:pb-10">
          <DashboardHeader
            usuario={USUARIO.nombre}
            anio={periodo.anio}
            mes={periodo.mes}
            onCambiarMes={cambiarMes}
            onRegistrar={registrarMovimiento}
          />
          {hayMovimientos ? (
            <DashboardContent resumen={resumen} />
          ) : (
            <EmptyState mes={periodo.mes} onRegistrar={registrarMovimiento} />
          )}
        </main>
      </div>
      <BottomNav activo="Inicio" onRegistrar={registrarMovimiento} />
    </div>
  )
}
