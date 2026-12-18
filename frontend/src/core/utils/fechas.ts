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
  if (!esFechaISO(fechaISO) || !esFechaISO(hoyISO)) return 'Sin fecha'
  const fecha = aFecha(fechaISO)
  const dias = Math.round((aFecha(hoyISO).getTime() - fecha.getTime()) / MS_POR_DIA)
  if (dias === 0) return 'Hoy'
  if (dias === 1) return 'Ayer'
  return `${fecha.getDate()} ${mesCorto(fecha.getMonth())}`
}

/** "2026-12-12" → true; "2026-02-30", "12/12/2026" o "" → false */
export function esFechaISO(texto: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(texto)) return false
  const [anio, mes, dia] = texto.split('-').map(Number)
  const fecha = new Date(Date.UTC(anio, mes - 1, dia))
  return fecha.getUTCFullYear() === anio && fecha.getUTCMonth() === mes - 1 && fecha.getUTCDate() === dia
}

/** "2026-12-12" → "12 dic 2026" */
export function fechaCorta(fechaISO: string): string {
  if (!esFechaISO(fechaISO)) return 'Sin fecha'
  const fecha = aFecha(fechaISO)
  return `${fecha.getDate()} ${mesCorto(fecha.getMonth())} ${fecha.getFullYear()}`
}
