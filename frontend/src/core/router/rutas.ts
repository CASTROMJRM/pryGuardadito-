import { ArrowLeftRight, LayoutDashboard, LogOut, Tag, Target } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type IdRuta = 'inicio' | 'movimientos' | 'presupuestos' | 'categorias' | 'login'

export interface Ruta {
  id: IdRuta
  hash: string
  texto: string
  icono: LucideIcon
}

export const RUTAS: Record<IdRuta, Ruta> = {
  inicio: { id: 'inicio', hash: '#/', texto: 'Inicio', icono: LayoutDashboard },
  movimientos: { id: 'movimientos', hash: '#/movimientos', texto: 'Movimientos', icono: ArrowLeftRight },
  presupuestos: { id: 'presupuestos', hash: '#/presupuestos', texto: 'Presupuestos', icono: Target },
  categorias: { id: 'categorias', hash: '#/categorias', texto: 'Categorías', icono: Tag },
  login: { id: 'login', hash: '#/login', texto: 'Iniciar sesión', icono: LogOut },
}

/** Rutas del menú principal (Sidebar y BottomNav), en orden. */
export const RUTAS_MENU: Ruta[] = [RUTAS.inicio, RUTAS.movimientos, RUTAS.presupuestos, RUTAS.categorias]

/** "#/movimientos" → ruta de movimientos. Hash vacío o desconocido → inicio. */
export function rutaPorHash(hash: string): Ruta {
  return Object.values(RUTAS).find((ruta) => ruta.hash === hash) ?? RUTAS.inicio
}
