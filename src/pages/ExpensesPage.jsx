import { Plus } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import PrimaryButton from '../components/ui/PrimaryButton'
import DataTable from '../components/ui/DataTable'
import StatusBadge from '../components/ui/StatusBadge'
import { expenses } from '../data/mockData'
export default function ExpensesPage() { return <><PageHeader eyebrow="Finanzas" title="Gastos" description="Registro frontend de egresos operativos. Luego podrá conectarse al backend y a movimientos de caja." action={<PrimaryButton><Plus size={18} />Registrar gasto</PrimaryButton>} /><div className="mb-5 grid gap-4 sm:grid-cols-3">{[['Gastos de hoy', '$186.45'], ['Gastos del mes', '$2,840.75'], ['Mayor categoría', 'Mantenimiento']].map(([l, v]) => <div key={l} className="rounded-2xl border soft-border bg-white p-5 card-shadow"><p className="text-sm font-semibold text-slate-500">{l}</p><p className="mt-2 text-2xl font-black text-slate-900">{v}</p></div>)}</div><DataTable rows={expenses} columns={[{ key: 'date', label: 'Fecha' }, { key: 'concept', label: 'Concepto' }, { key: 'category', label: 'Categoría' }, { key: 'provider', label: 'Proveedor' }, { key: 'amount', label: 'Monto', render: v => <span className="font-extrabold text-rose-600">-${v.toFixed(2)}</span> }, { key: 'status', label: 'Estado', render: v => <StatusBadge>{v}</StatusBadge> }]} /></> }
