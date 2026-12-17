import { Wallet } from 'lucide-react'

export default function LoginPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-fondo px-4 text-tinta">
      <section className="flex w-full max-w-sm flex-col items-center rounded-lg border border-borde bg-superficie px-6 py-14 text-center">
        <span className="grid size-12 place-items-center rounded-md bg-primario text-superficie" aria-hidden="true">
          <Wallet size={24} strokeWidth={1.75} />
        </span>
        <h1 className="mt-4 text-2xl font-bold text-tinta">Iniciar sesión</h1>
        <p className="mt-1 text-sm text-texto-suave">Próximamente</p>
      </section>
    </main>
  )
}
