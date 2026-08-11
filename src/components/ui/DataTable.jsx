export default function DataTable({ columns, rows, emptyText = 'No hay registros disponibles.' }) {
  return (
    <div className="overflow-hidden rounded-2xl border soft-border bg-white card-shadow">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-slate-100 bg-slate-50/70 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              {columns.map((column) => <th key={column.key} className="px-5 py-3.5 font-bold">{column.label}</th>)}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.length ? rows.map((row, index) => (
              <tr key={row.id ?? index} className="transition hover:bg-garden-50/40">
                {columns.map((column) => (
                  <td key={column.key} className="whitespace-nowrap px-5 py-4 text-slate-600">
                    {column.render ? column.render(row[column.key], row) : row[column.key]}
                  </td>
                ))}
              </tr>
            )) : (
              <tr><td colSpan={columns.length} className="px-5 py-10 text-center text-slate-400">{emptyText}</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
