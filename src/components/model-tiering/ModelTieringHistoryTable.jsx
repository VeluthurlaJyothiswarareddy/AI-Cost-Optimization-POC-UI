function formatTimestamp(value) {
  if (!value) return '—'
  return new Date(value).toLocaleString()
}

function formatCost(cost) {
  return `$${Number(cost).toLocaleString(undefined, { minimumFractionDigits: 6, maximumFractionDigits: 6 })}`
}

function truncate(text, max = 60) {
  if (!text) return '—'
  return text.length > max ? `${text.slice(0, max)}…` : text
}

export default function ModelTieringHistoryTable({ history, loading, error }) {
  const rows = Array.isArray(history) ? history : []

  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 px-6 py-4">
        <h2 className="text-lg font-semibold text-slate-900">Request History</h2>
        <p className="mt-1 text-sm text-slate-500">Latest routed requests sorted by timestamp</p>
      </div>

      {error && (
        <div className="mx-6 mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              {[
                'Timestamp',
                'Prompt',
                'Tier',
                'Selected Model',
                'Input Tokens',
                'Output Tokens',
                'Cost',
              ].map((header) => (
                <th
                  key={header}
                  className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i}>
                  {Array.from({ length: 7 }).map((__, j) => (
                    <td key={j} className="px-4 py-3">
                      <div className="h-4 animate-pulse rounded bg-slate-200" />
                    </td>
                  ))}
                </tr>
              ))
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-sm text-slate-500">
                  No routed requests yet. Analyze a prompt to populate history.
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50">
                  <td className="whitespace-nowrap px-4 py-3 text-sm text-slate-600">
                    {formatTimestamp(row.created_at)}
                  </td>
                  <td className="max-w-xs px-4 py-3 text-sm text-slate-700" title={row.prompt}>
                    {truncate(row.prompt)}
                  </td>
                  <td className="px-4 py-3 text-sm font-semibold text-slate-900">{row.tier}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{row.selected_model}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{row.input_tokens}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{row.output_tokens}</td>
                  <td className="px-4 py-3 text-sm font-medium text-emerald-700">
                    {formatCost(row.actual_cost)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
