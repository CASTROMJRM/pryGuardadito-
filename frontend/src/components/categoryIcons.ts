import { Briefcase, Car, Film, Home, Laptop, ShoppingCart, Tag, Zap } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const ICONOS: Record<string, LucideIcon> = {
  Comida: ShoppingCart,
  Transporte: Car,
  Hogar: Home,
  Ocio: Film,
  Servicios: Zap,
  Salario: Briefcase,
  'Ingreso extra': Laptop,
}

export function iconoCategoria(categoria: string): LucideIcon {
  return ICONOS[categoria] ?? Tag
}
