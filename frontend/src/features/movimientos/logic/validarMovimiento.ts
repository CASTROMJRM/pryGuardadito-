import { esFechaISO, fechaCorta } from '../../../core/utils/fechas'
import { formatoMXN } from '../../../core/utils/formatoMXN'
import type { Categoria, Movimiento, TipoMovimiento } from '../../../shared/types/finanzas'

// Estas reglas se repetirán con Zod en el backend (Fase 3). La validación del frontend
// es solo para la experiencia del usuario: el servidor nunca debe confiar en ella.

/** Valores tal como vienen del formulario (sin limpiar). */
export interface DatosMovimiento {
  descripcion: string
  monto: string
  tipo: string
  categoria: string
  fecha: string
}

export type CampoMovimiento = keyof DatosMovimiento
export type ErroresMovimiento = Partial<Record<CampoMovimiento, string>>
export type NuevoMovimiento = Omit<Movimiento, 'id'>

export type ResultadoValidacion =
  | { valido: true; errores: ErroresMovimiento; movimiento: NuevoMovimiento }
  | { valido: false; errores: ErroresMovimiento }

export const MAX_DESCRIPCION = 100
export const MONTO_MAXIMO = 9_999_999.99
export const FECHA_MINIMA = '2000-01-01'

const TIPOS: TipoMovimiento[] = ['ingreso', 'gasto']
/** Solo dígitos y hasta 2 decimales con punto: rechaza "-5", "1e3", "10.555", "Infinity". */
const FORMATO_MONTO = /^\d+(\.\d{1,2})?$/

function esTipo(valor: string): valor is TipoMovimiento {
  return (TIPOS as string[]).includes(valor)
}

/** Categorías que se pueden usar con ese tipo de movimiento. */
export function categoriasCompatibles(categorias: Categoria[], tipo: TipoMovimiento): Categoria[] {
  return categorias.filter((c) => c.tipo === tipo || c.tipo === 'ambos')
}

function validarMonto(texto: string): string | undefined {
  if (texto === '') return 'Escribe el monto.'
  if (!FORMATO_MONTO.test(texto)) return 'Escribe solo números, con hasta 2 decimales (ej. 1234.50).'
  const monto = Number(texto)
  if (monto <= 0) return `El monto debe ser mayor a ${formatoMXN(0)}.`
  if (monto > MONTO_MAXIMO) return `El monto no puede pasar de ${formatoMXN(MONTO_MAXIMO)}.`
}

function validarFecha(fecha: string, hoy: string): string | undefined {
  if (fecha === '') return 'Elige la fecha.'
  if (!esFechaISO(fecha)) return 'La fecha no es válida.'
  if (fecha < FECHA_MINIMA) return 'La fecha debe ser del año 2000 en adelante.'
  if (fecha > hoy) return `La fecha no puede ser posterior a hoy (${fechaCorta(hoy)}).`
}

/** Revisa y limpia los datos de un movimiento nuevo. Función pura: no modifica nada. */
export function validarMovimiento(datos: DatosMovimiento, categorias: Categoria[], hoy: string): ResultadoValidacion {
  const descripcion = datos.descripcion.trim()
  const monto = datos.monto.trim()
  const errores: ErroresMovimiento = {}

  if (descripcion.length > MAX_DESCRIPCION) errores.descripcion = `Máximo ${MAX_DESCRIPCION} caracteres.`
  const errorMonto = validarMonto(monto)
  if (errorMonto) errores.monto = errorMonto

  if (!esTipo(datos.tipo)) {
    errores.tipo = 'Elige si es ingreso o gasto.'
  } else if (!categoriasCompatibles(categorias, datos.tipo).some((c) => c.nombre === datos.categoria)) {
    errores.categoria = `Elige una categoría de ${datos.tipo} de la lista.`
  }

  const errorFecha = validarFecha(datos.fecha, hoy)
  if (errorFecha) errores.fecha = errorFecha

  if (Object.keys(errores).length > 0 || !esTipo(datos.tipo)) return { valido: false, errores }

  return {
    valido: true,
    errores,
    movimiento: {
      descripcion,
      monto: Math.round(Number(monto) * 100) / 100,
      tipo: datos.tipo,
      categoria: datos.categoria,
      fecha: datos.fecha,
    },
  }
}
