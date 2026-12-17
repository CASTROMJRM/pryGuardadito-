export type EstadoPresupuesto = 'normal' | 'cerca' | 'excedido'

export function porcentajeUso(usado: number, limite: number): number {
  return limite > 0 ? (usado / limite) * 100 : 0
}

/** normal < 80% · cerca 80–100% · excedido > 100% */
export function estadoPresupuesto(porcentaje: number): EstadoPresupuesto {
  if (porcentaje > 100) return 'excedido'
  if (porcentaje >= 80) return 'cerca'
  return 'normal'
}
