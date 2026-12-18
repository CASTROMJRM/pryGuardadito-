import type { Categoria, Movimiento } from '../../../shared/types/finanzas'

// Datos de ejemplo (diciembre 2026). Se reemplazan por la API.
// Los totales y el gasto por categoría coinciden con el mock del dashboard.
export const HOY = '2026-12-12'

export const CATEGORIAS: Categoria[] = [
  { nombre: 'Comida', tipo: 'gasto' },
  { nombre: 'Transporte', tipo: 'gasto' },
  { nombre: 'Hogar', tipo: 'gasto' },
  { nombre: 'Ocio', tipo: 'gasto' },
  { nombre: 'Servicios', tipo: 'gasto' },
  { nombre: 'Salario', tipo: 'ingreso' },
  { nombre: 'Ingreso extra', tipo: 'ingreso' },
]

export const MOVIMIENTOS_DIC_2026: Movimiento[] = [
  { id: 'm1', descripcion: 'Súper semanal', categoria: 'Comida', tipo: 'gasto', monto: 1180.4, fecha: '2026-12-12' },
  { id: 'm2', descripcion: 'Uber al trabajo', categoria: 'Transporte', tipo: 'gasto', monto: 145, fecha: '2026-12-12' },
  { id: 'm3', descripcion: 'Cine con amigos', categoria: 'Ocio', tipo: 'gasto', monto: 320, fecha: '2026-12-11' },
  { id: 'm4', descripcion: 'Proyecto freelance', categoria: 'Ingreso extra', tipo: 'ingreso', monto: 6000, fecha: '2026-12-11' },
  { id: 'm5', descripcion: 'Renta', categoria: 'Hogar', tipo: 'gasto', monto: 5500, fecha: '2026-12-01' },
  { id: 'm6', descripcion: 'Nómina', categoria: 'Salario', tipo: 'ingreso', monto: 12500, fecha: '2026-12-01' },
  { id: 'm7', descripcion: 'Recibo de luz', categoria: 'Servicios', tipo: 'gasto', monto: 500, fecha: '2026-12-05' },
  { id: 'm8', descripcion: 'Despensa del mes', categoria: 'Comida', tipo: 'gasto', monto: 1870.1, fecha: '2026-12-08' },
  { id: 'm9', descripcion: 'Gasolina', categoria: 'Transporte', tipo: 'gasto', monto: 1095, fecha: '2026-12-07' },
  { id: 'm10', descripcion: 'Boletos de concierto', categoria: 'Ocio', tipo: 'gasto', monto: 630, fecha: '2026-12-09' },
]
