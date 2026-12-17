import type { ReactNode } from 'react'
import BottomNav from './BottomNav'
import Sidebar from './Sidebar'
import TopBar from './TopBar'

interface Props {
  usuario: string
  children: ReactNode
  onRegistrar?: () => void
}

export default function AppLayout({ usuario, children, onRegistrar }: Props) {
  return (
    <div className="min-h-screen bg-fondo text-tinta">
      <Sidebar />
      <div className="lg:pl-60">
        <TopBar usuario={usuario} />
        <main className="mx-auto flex max-w-300 flex-col gap-4 px-4 pt-5 pb-28 lg:gap-5 lg:px-8 lg:pb-10">
          {children}
        </main>
      </div>
      <BottomNav onRegistrar={onRegistrar} />
    </div>
  )
}
