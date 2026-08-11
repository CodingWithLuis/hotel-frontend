import { BedDouble, Building2, CalendarCheck2, CircleDollarSign, PackageSearch, UsersRound, WalletCards } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import StatCard from '../components/ui/StatCard'
import DataTable from '../components/ui/DataTable'
import StatusBadge from '../components/ui/StatusBadge'
import { dashboardMetrics, reservations } from '../data/mockData'

const money = (n) => new Intl.NumberFormat('es-SV', { style: 'currency', currency: 'USD' }).format(n)

export default function DashboardPage() {
  const m = dashboardMetrics
  return (
    <>
      <PageHeader eyebrow="Resumen general" title="Dashboard" description="Visión rápida de la operación de Torre Jardín para hoy, 10 de agosto de 2026." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={BedDouble} label="Ocupación" value={`${m.occupancy}%`} detail={`${m.occupiedRooms} de ${m.totalRooms} habitaciones ocupadas`} />
        <StatCard icon={UsersRound} label="Huéspedes activos" value={m.currentGuests} detail={`${m.checkInsToday} ingresos · ${m.checkOutsToday} salidas hoy`} accent="blue" />
        <StatCard icon={WalletCards} label="Caja chica" value={money(m.pettyCashBalance)} detail="Saldo de la apertura actual" accent="amber" />
        <StatCard icon={CircleDollarSign} label="Gastos del mes" value={money(m.monthlyExpenses)} detail="Acumulado de agosto" accent="rose" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.45fr_.75fr]">
        <section>
          <div className="mb-3 flex items-center justify-between"><div><h3 className="text-lg font-extrabold text-slate-900">Próximas reservaciones</h3><p className="text-sm text-slate-500">Entradas y estancias más cercanas.</p></div><CalendarCheck2 size={22} className="text-garden-600"/></div>
          <DataTable columns={[
            { key: 'code', label: 'Reserva' },
            { key: 'guest', label: 'Huésped' },
            { key: 'room', label: 'Hab.' },
            { key: 'arrival', label: 'Entrada' },
            { key: 'status', label: 'Estado', render: v => <StatusBadge>{v}</StatusBadge> },
          ]} rows={reservations} />
        </section>

        <section className="space-y-4">
          <div className="rounded-2xl bg-gradient-to-br from-garden-800 to-garden-600 p-6 text-white card-shadow">
            <p className="text-xs font-bold uppercase tracking-[.16em] text-garden-100">Operación del día</p>
            <div className="mt-5 grid grid-cols-2 gap-4">
              <div><p className="text-3xl font-black">{m.checkInsToday}</p><p className="text-sm text-garden-100">Check-ins</p></div>
              <div><p className="text-3xl font-black">{m.checkOutsToday}</p><p className="text-sm text-garden-100">Check-outs</p></div>
              <div><p className="text-3xl font-black">{m.activeLocals}</p><p className="text-sm text-garden-100">Locales activos</p></div>
              <div><p className="text-3xl font-black">{m.inventoryAlerts}</p><p className="text-sm text-garden-100">Alertas inventario</p></div>
            </div>
          </div>
          <div className="rounded-2xl border soft-border bg-white p-6 card-shadow">
            <h3 className="font-extrabold text-slate-900">Atajos</h3>
            <div className="mt-4 grid gap-3">
              {[['Registrar huésped', UsersRound], ['Nueva reservación', CalendarCheck2], ['Registrar gasto', CircleDollarSign], ['Movimiento de caja', WalletCards], ['Revisar inventario', PackageSearch], ['Administrar locales', Building2]].map(([label, Icon]) => (
                <button key={label} className="flex items-center gap-3 rounded-xl border border-slate-100 px-4 py-3 text-left text-sm font-semibold text-slate-600 transition hover:border-garden-200 hover:bg-garden-50 hover:text-garden-800"><Icon size={18}/>{label}</button>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
