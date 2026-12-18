import { useMovimientos } from '../../movimientos'
import { useResumenMes } from '../logic/useResumenMes'
import { useUsuario } from '../logic/useUsuario'
import DashboardContent from './DashboardContent'
import DashboardHeader from './DashboardHeader'
import EmptyState from './EmptyState'

export default function DashboardPage() {
  const usuario = useUsuario()
  const { periodo, cambiarMes, resumen, hayMovimientos } = useResumenMes()
  const { abrirFormulario } = useMovimientos()

  return (
    <>
      <DashboardHeader
        usuario={usuario.nombre}
        anio={periodo.anio}
        mes={periodo.mes}
        onCambiarMes={cambiarMes}
        onRegistrar={abrirFormulario}
      />
      {hayMovimientos && resumen ? (
        <DashboardContent resumen={resumen} />
      ) : (
        <EmptyState mes={periodo.mes} onRegistrar={abrirFormulario} />
      )}
    </>
  )
}
