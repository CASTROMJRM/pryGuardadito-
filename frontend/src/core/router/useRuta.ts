import { useSyncExternalStore } from 'react'
import { rutaPorHash } from './rutas'
import type { Ruta } from './rutas'

function suscribir(avisar: () => void) {
  window.addEventListener('hashchange', avisar)
  return () => window.removeEventListener('hashchange', avisar)
}

function leerHash() {
  return window.location.hash
}

/** Ruta actual según el hash de la URL; se actualiza con cada 'hashchange'. */
export function useRuta(): Ruta {
  return rutaPorHash(useSyncExternalStore(suscribir, leerHash))
}
