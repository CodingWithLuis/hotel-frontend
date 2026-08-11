import { Bell, ChevronLeft, ChevronRight, Search } from 'lucide-react'
import { useLocation } from 'react-router-dom'

const titles = {
  '/': 'Dashboard',
  '/huespedes': 'Huéspedes',
  '/reservas': 'Reservas',
  '/habitaciones': 'Habitaciones',
  '/locales': 'Locales',
  '/inventario': 'Inventario',
  '/gastos': 'Gastos',
  '/caja-chica': 'Caja chica',
  '/reportes': 'Reportes',
  '/administracion': 'Administración',
}

export default function Topbar({ collapsed, setCollapsed }) {
  const location = useLocation()
  return (
    <header className="sticky top-0 z-30 flex h-[84px] items-center justify-between border-b border-slate-200/80 bg-white/90 px-5 backdrop-blur-xl md:px-8">
      <div className="flex items-center gap-3 pl-12 lg:pl-0">
        <button onClick={() => setCollapsed(!collapsed)} className="hidden h-9 w-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 lg:grid" aria-label="Contraer menú">
          {collapsed ? <ChevronRight size={20}/> : <ChevronLeft size={20}/>} 
        </button>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[.16em] text-garden-600">Torre Jardín</p>
          <h2 className="text-lg font-extrabold text-slate-800">{titles[location.pathname] || 'Panel'}</h2>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 md:flex">
          <Search size={17} className="text-slate-400" />
          <input className="w-44 bg-transparent text-sm outline-none placeholder:text-slate-400" placeholder="Buscar..." />
        </div>
        <button className="relative grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-500 hover:bg-slate-50">
          <Bell size={18} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
        </button>
      </div>
    </header>
  )
}
