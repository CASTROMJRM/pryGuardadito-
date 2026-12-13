const MESES = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
]

const MS_POR_DIA = 86_400_000

/** 11 → "diciembre" */
export function nombreMes(mes: number): string {
  return MESES[mes]
}

/** 11 → "dic" */
export function mesCorto(mes: number): string {
  return MESES[mes].slice(0, 3)
}

export function capitalizar(texto: string): string {
  return texto.charAt(0).toUpperCase() + texto.slice(1)
}

export function diasDelMes(anio: number, mes: number): number {
  return new Date(anio, mes + 1, 0).getDate()
}

function aFecha(fechaISO: string): Date {
  return new Date(`${fechaISO}T00:00:00`)
}

export function diaDelMes(fechaISO: string): number {
  return aFecha(fechaISO).getDate()
}

/** "Hoy", "Ayer" o "1 dic" */
export function fechaRelativa(fechaISO: string, hoyISO: string): string {
  const fecha = aFecha(fechaISO)
  const dias = Math.round((aFecha(hoyISO).getTime() - fecha.getTime()) / MS_POR_DIA)
  if (dias === 0) return 'Hoy'
  if (dias === 1) return 'Ayer'
  return `${fecha.getDate()} ${mesCorto(fecha.getMonth())}`
}
