export default function StatCard({ icon: Icon, label, value, detail, accent = 'green' }) {
  const accents = {
    green: 'bg-garden-50 text-garden-700 ring-garden-100',
    blue: 'bg-blue-50 text-blue-700 ring-blue-100',
    amber: 'bg-amber-50 text-amber-700 ring-amber-100',
    rose: 'bg-rose-50 text-rose-700 ring-rose-100',
  }

  return (
    <div className="rounded-2xl border soft-border bg-white p-5 card-shadow">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-slate-500">{label}</p>
          <p className="mt-2 text-3xl font-black tracking-tight text-slate-900">{value}</p>
          <p className="mt-2 text-xs font-medium text-slate-400">{detail}</p>
        </div>
        <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ring-1 ${accents[accent]}`}>
          <Icon size={21} strokeWidth={2.1} />
        </div>
      </div>
    </div>
  )
}
