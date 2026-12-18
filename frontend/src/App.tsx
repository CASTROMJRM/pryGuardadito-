import type { ComponentType } from 'react'
import AppLayout from './core/layout/AppLayout'
import type { IdRuta } from './core/router/rutas'
import { useRuta } from './core/router/useRuta'
import { LoginPage } from './features/auth'
import { CategoriasPage } from './features/categorias'
import { DashboardPage, useUsuario } from './features/dashboard'
import { MovimientoForm, MovimientosPage, MovimientosProvider, useMovimientos } from './features/movimientos'
import { PresupuestosPage } from './features/presupuestos'

const PAGINAS: Record<Exclude<IdRuta, 'login'>, ComponentType> = {
  inicio: DashboardPage,
  movimientos: MovimientosPage,
  presupuestos: PresupuestosPage,
  categorias: CategoriasPage,
}

/** Layout, vista actual y formulario de registro (se abre desde cualquier vista). */
function Contenido({ pagina: Pagina }: { pagina: ComponentType }) {
  const usuario = useUsuario()
  const { formularioAbierto, abrirFormulario } = useMovimientos()

  return (
    <AppLayout usuario={usuario.nombre} onRegistrar={abrirFormulario}>
      <Pagina />
      {formularioAbierto && <MovimientoForm />}
    </AppLayout>
  )
}

export default function App() {
  const ruta = useRuta()

  if (ruta.id === 'login') return <LoginPage />

  return (
    <MovimientosProvider>
      <Contenido pagina={PAGINAS[ruta.id]} />
    </MovimientosProvider>
  )
}
