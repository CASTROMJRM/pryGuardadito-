import { useId, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import type { TipoMovimiento } from '../../../shared/types/finanzas'
import Button from '../../../shared/ui/Button'
import Modal from '../../../shared/ui/Modal'
import { useMovimientos } from '../logic/useMovimientos'
import { FECHA_MINIMA, MAX_DESCRIPCION, categoriasCompatibles } from '../logic/validarMovimiento'
import type { CampoMovimiento, DatosMovimiento, ErroresMovimiento } from '../logic/validarMovimiento'
import CampoFormulario from './CampoFormulario'
import MensajeError from './MensajeError'

const CAMPO =
  'h-10 w-full rounded-md border bg-superficie px-3 text-sm text-tinta outline-none placeholder:text-texto-suave focus:border-primario'

/** Orden visual: el foco va al primer campo con error. */
const ORDEN: CampoMovimiento[] = ['descripcion', 'monto', 'tipo', 'categoria', 'fecha']

const TIPOS: { valor: TipoMovimiento; texto: string }[] = [
  { valor: 'gasto', texto: 'Gasto' },
  { valor: 'ingreso', texto: 'Ingreso' },
]

/** Modal para registrar un movimiento. */
export default function MovimientoForm() {
  const { categorias, hoy, agregarMovimiento, cerrarFormulario } = useMovimientos()
  const base = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const enviando = useRef(false)

  const primeraCategoria = (t: TipoMovimiento) => categoriasCompatibles(categorias, t)[0]?.nombre ?? ''
  const idCampo = (campo: CampoMovimiento) => `${base}-${campo}`
  const idError = (campo: CampoMovimiento) => `${base}-${campo}-error`

  const [datos, setDatos] = useState<DatosMovimiento>(() => ({
    descripcion: '',
    monto: '',
    tipo: 'gasto',
    categoria: primeraCategoria('gasto'),
    fecha: hoy,
  }))
  const [errores, setErrores] = useState<ErroresMovimiento>({})
  const tipo: TipoMovimiento = datos.tipo === 'ingreso' ? 'ingreso' : 'gasto'

  /** Atributos de accesibilidad y estilo de un campo según su error. */
  const control = (campo: CampoMovimiento) => ({
    id: idCampo(campo),
    'data-campo': campo,
    'aria-invalid': errores[campo] ? true : undefined,
    'aria-describedby': errores[campo] ? idError(campo) : undefined,
    className: `${CAMPO} ${errores[campo] ? 'border-gasto' : 'border-borde'}`,
  })

  const props = (campo: CampoMovimiento) => ({
    htmlFor: idCampo(campo),
    idError: idError(campo),
    error: errores[campo],
  })

  function cambiar(cambios: Partial<DatosMovimiento>) {
    setDatos((previos) => ({ ...previos, ...cambios }))
    setErrores((previos) => {
      const siguientes = { ...previos }
      for (const campo of Object.keys(cambios) as CampoMovimiento[]) delete siguientes[campo]
      return siguientes
    })
  }

  function cambiarTipo(nuevo: TipoMovimiento) {
    cambiar({ tipo: nuevo, categoria: primeraCategoria(nuevo) })
  }

  function guardar(e: FormEvent) {
    e.preventDefault()
    if (enviando.current) return // evita el doble envío (doble clic o Enter repetido)
    enviando.current = true

    const resultado = agregarMovimiento(datos)
    if (resultado.valido) {
      cerrarFormulario()
      return
    }

    enviando.current = false
    setErrores(resultado.errores)
    const primero = ORDEN.find((campo) => resultado.errores[campo])
    formRef.current?.querySelector<HTMLElement>(`[data-campo="${primero}"]`)?.focus()
  }

  return (
    <Modal titulo="Registrar movimiento" onCerrar={cerrarFormulario}>
      {/* noValidate: los mensajes son nuestros, en español y debajo de cada campo */}
      <form ref={formRef} onSubmit={guardar} noValidate className="flex flex-col gap-4">
        <CampoFormulario etiqueta="Descripción (opcional)" {...props('descripcion')}>
          <input
            type="text"
            maxLength={MAX_DESCRIPCION}
            value={datos.descripcion}
            onChange={(e) => cambiar({ descripcion: e.target.value })}
            placeholder="Ej. Súper semanal"
            {...control('descripcion')}
          />
        </CampoFormulario>
        <CampoFormulario etiqueta="Monto (MXN)" {...props('monto')}>
          <input
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={datos.monto}
            onChange={(e) => cambiar({ monto: e.target.value })}
            placeholder="0.00"
            {...control('monto')}
          />
        </CampoFormulario>
        <div className="flex flex-col gap-1.5">
          <div
            role="group"
            aria-label="Tipo"
            aria-describedby={errores.tipo ? idError('tipo') : undefined}
            className="flex gap-2"
          >
            {TIPOS.map(({ valor, texto }, i) => (
              <Button
                key={valor}
                data-campo={i === 0 ? 'tipo' : undefined}
                variante={valor === datos.tipo ? 'primaria' : 'secundaria'}
                aria-pressed={valor === datos.tipo}
                onClick={() => cambiarTipo(valor)}
                className="flex-1"
              >
                {texto}
              </Button>
            ))}
          </div>
          <MensajeError id={idError('tipo')} mensaje={errores.tipo} />
        </div>
        <CampoFormulario etiqueta="Categoría" {...props('categoria')}>
          <select value={datos.categoria} onChange={(e) => cambiar({ categoria: e.target.value })} {...control('categoria')}>
            {categoriasCompatibles(categorias, tipo).map((c) => (
              <option key={c.nombre}>{c.nombre}</option>
            ))}
          </select>
        </CampoFormulario>
        <CampoFormulario etiqueta="Fecha" {...props('fecha')}>
          <input
            type="date"
            min={FECHA_MINIMA}
            max={hoy}
            value={datos.fecha}
            onChange={(e) => cambiar({ fecha: e.target.value })}
            {...control('fecha')}
          />
        </CampoFormulario>
        <div className="mt-2 flex justify-end gap-2">
          <Button variante="secundaria" onClick={cerrarFormulario}>
            Cancelar
          </Button>
          <Button type="submit">Guardar</Button>
        </div>
      </form>
    </Modal>
  )
}
