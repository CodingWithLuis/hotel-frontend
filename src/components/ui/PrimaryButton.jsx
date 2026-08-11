export default function PrimaryButton({ children, onClick, type = 'button' }) {
  return (
    <button type={type} onClick={onClick} className="inline-flex items-center justify-center gap-2 rounded-xl bg-garden-700 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-garden-700/15 transition hover:bg-garden-800 active:translate-y-px">
      {children}
    </button>
  )
}
