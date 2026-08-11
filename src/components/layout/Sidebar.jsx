import {
  BedDouble,
  Boxes,
  Building2,
  CalendarDays,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Menu,
  ReceiptText,
  ShieldCheck,
  Users,
  WalletCards,
  X,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import Logo from '../ui/Logo'

const items = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/huespedes', label: 'Huéspedes', icon: Users },
  { to: '/reservas', label: 'Reservas', icon: CalendarDays },
  { to: '/habitaciones', label: 'Habitaciones', icon: BedDouble },
  { to: '/locales', label: 'Locales', icon: Building2 },
  { to: '/inventario', label: 'Inventario', icon: Boxes },
  { to: '/gastos', label: 'Gastos', icon: ReceiptText },
  { to: '/caja-chica', label: 'Caja chica', icon: WalletCards },
  { to: '/reportes', label: 'Reportes', icon: ClipboardList },
  { to: '/administracion', label: 'Administración', icon: ShieldCheck },
]

export default function Sidebar({ open, setOpen, collapsed, setCollapsed }) {
  return (
    <>
      <button onClick={() => setOpen(true)} className="fixed left-4 top-4 z-40 grid h-10 w-10 place-items-center rounded-xl bg-white text-slate-700 shadow lg:hidden" aria-label="Abrir menú">
        <Menu size={20} />
      </button>
      {open && <div onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-slate-900/35 backdrop-blur-sm lg:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r border-slate-200/80 bg-white transition-all duration-300 ${collapsed ? 'lg:w-[92px]' : 'lg:w-[280px]'} ${open ? 'translate-x-0 w-[280px]' : '-translate-x-full w-[280px]'} lg:translate-x-0`}>
        <div className="flex h-[84px] items-center justify-between border-b border-slate-100 px-5">
          <Logo compact={collapsed} />
          <button onClick={() => setOpen(false)} className="grid h-9 w-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 lg:hidden"><X size={19}/></button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
          {items.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)} className={({ isActive }) => `group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${isActive ? 'bg-garden-700 text-white shadow-lg shadow-garden-700/15' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}>
              <Icon size={20} strokeWidth={2} className="shrink-0" />
              {!collapsed && <span>{label}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-slate-100 p-3">
          <div className={`flex items-center ${collapsed ? 'justify-center' : 'gap-3'} rounded-xl bg-slate-50 p-3`}>
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-garden-700 text-sm font-black text-white">GR</div>
            {!collapsed && <div className="min-w-0 flex-1"><p className="truncate text-sm font-bold text-slate-800">Gustavo Rivas</p><p className="text-xs text-slate-500">Administrador</p></div>}
            {!collapsed && <LogOut size={18} className="text-slate-400" />}
          </div>
        </div>
      </aside>
    </>
  )
}
