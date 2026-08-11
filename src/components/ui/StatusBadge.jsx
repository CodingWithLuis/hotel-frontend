export default function StatusBadge({ children }) {
  const text = String(children).toLowerCase()
  let cls = 'bg-slate-100 text-slate-600'
  if (['confirmada','activo','correcto','disponible','registrado','ingreso','check-in'].some(v => text.includes(v))) cls = 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100'
  if (['pendiente','reservada','bajo'].some(v => text.includes(v))) cls = 'bg-amber-50 text-amber-700 ring-1 ring-amber-100'
  if (['egreso','mantenimiento','cancelada'].some(v => text.includes(v))) cls = 'bg-rose-50 text-rose-700 ring-1 ring-rose-100'
  if (text.includes('ocupada')) cls = 'bg-blue-50 text-blue-700 ring-1 ring-blue-100'
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${cls}`}>{children}</span>
}
