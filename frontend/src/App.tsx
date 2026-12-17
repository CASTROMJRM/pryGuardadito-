import type { ComponentType } from 'react'
import AppLayout from './core/layout/AppLayout'
import type { IdRuta } from './core/router/rutas'
import { useRuta } from './core/router/useRuta'
import { LoginPage } from './features/auth'
import { CategoriasPage } from './features/categorias'
import { DashboardPage, useUsuario } from './features/dashboard'
import { MovimientosPage } from './features/movimientos'
import { PresupuestosPage } from './features/presupuestos'

const PAGINAS: Record<Exclude<IdRuta, 'login'>, ComponentType> = {
  inicio: DashboardPage,
  movimientos: MovimientosPage,
  presupuestos: PresupuestosPage,
  categorias: CategoriasPage,
}

export default function App() {
  const ruta = useRuta()
  const usuario = useUsuario()

  if (ruta.id === 'login') return <LoginPage />

  const Pagina = PAGINAS[ruta.id]
  return (
    <AppLayout usuario={usuario.nombre}>
      <Pagina />
    </AppLayout>
  )
}
