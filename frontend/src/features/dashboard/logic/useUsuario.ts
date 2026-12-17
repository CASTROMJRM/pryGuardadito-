import { obtenerUsuario } from '../data/resumen.service'

/** Usuario actual (mock). Se moverá a auth cuando exista el login real. */
export function useUsuario() {
  return obtenerUsuario()
}
