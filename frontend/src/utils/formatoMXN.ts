const formateador = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
})

/** 1234 → "$1,234.00" */
export function formatoMXN(monto: number): string {
  return formateador.format(monto)
}

/** 7500 → "$7.5k" (para ejes de gráficas) */
export function formatoMXNCorto(monto: number): string {
  if (monto === 0) return '$0'
  const miles = (monto / 1000).toLocaleString('es-MX', { maximumFractionDigits: 1 })
  return `$${miles}k`
}
