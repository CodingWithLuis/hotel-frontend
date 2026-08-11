export default function Logo({ compact = false }) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-garden-700 to-garden-500 shadow-lg shadow-garden-700/20">
        <div className="absolute -left-2 bottom-0 h-8 w-3 rotate-12 bg-white/90" />
        <div className="absolute left-4 bottom-0 h-10 w-3 rotate-6 bg-white/80" />
        <div className="absolute left-7 bottom-0 h-7 w-3 -rotate-3 bg-white/70" />
        <span className="absolute right-1 top-1 text-lg text-lime-300">✦</span>
      </div>
      {!compact && (
        <div className="leading-tight">
          <div className="text-base font-extrabold tracking-tight text-slate-800">Torre Jardín</div>
          <div className="text-[11px] font-semibold uppercase tracking-[.18em] text-garden-600">Hotel Management</div>
        </div>
      )}
    </div>
  )
}
