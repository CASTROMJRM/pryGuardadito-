import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { obtenerCategorias, obtenerHoy, obtenerMovimientos } from '../data/movimientos.service'
import { MovimientosContext } from './movimientosContext'
import type { MovimientosContextValue } from './movimientosContext'
import { validarMovimiento } from './validarMovimiento'
import type { DatosMovimiento } from './validarMovimiento'

// Contador local: el id es único aunque se registren 2 movimientos en el mismo milisegundo.
// No usa crypto.randomUUID porque no existe fuera de HTTPS (ej. probar en el celular por la red local).
let contador = 0
function nuevoId(): string {
  contador += 1
  return `m-${Date.now()}-${contador}`
}

/** Guarda los movimientos en memoria para que no se pierdan al cambiar de vista. */
export default function MovimientosProvider({ children }: { children: ReactNode }) {
  const [movimientos, setMovimientos] = useState(obtenerMovimientos)
  const [formularioAbierto, setFormularioAbierto] = useState(false)

  const valor = useMemo<MovimientosContextValue>(() => {
    const categorias = obtenerCategorias()
    const hoy = obtenerHoy()

    return {
      movimientos,
      categorias,
      hoy,
      agregarMovimiento: (datos: DatosMovimiento) => {
        // Se vuelve a validar aquí: no se confía en que el formulario lo haya hecho.
        const resultado = validarMovimiento(datos, categorias, hoy)
        if (resultado.valido) {
          const nuevo = { ...resultado.movimiento, id: nuevoId() }
          // Va al inicio: entre movimientos de la misma fecha, el nuevo queda arriba.
          setMovimientos((previos) => [nuevo, ...previos])
        }
        return resultado
      },
      formularioAbierto,
      abrirFormulario: () => setFormularioAbierto(true),
      cerrarFormulario: () => setFormularioAbierto(false),
    }
  }, [movimientos, formularioAbierto])

  return <MovimientosContext value={valor}>{children}</MovimientosContext>
}
