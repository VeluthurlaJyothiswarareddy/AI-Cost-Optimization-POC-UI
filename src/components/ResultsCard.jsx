function Stat({ label, value }) {
  return (
    <div className="rounded-lg bg-slate-50 px-4 py-3">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-1 text-sm font-semibold text-slate-900">{value}</p>
    </div>
  )
}

export default function ResultsCard({ result, loading }) {
  if (loading) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Results</h2>
        <div className="mt-4 space-y-3">
          <div className="h-4 w-full animate-pulse rounded bg-slate-200" />
          <div className="h-4 w-5/6 animate-pulse rounded bg-slate-200" />
          <div className="h-4 w-4/6 animate-pulse rounded bg-slate-200" />
        </div>
      </div>
    )
  }

  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Results</h2>
        <p className="mt-3 text-sm text-slate-500">
          Send a prompt to see the LLM response and token usage metrics.
        </p>
      </div>
    )
  }

  const formatCost = (cost) =>
    `$${Number(cost).toLocaleString(undefined, { minimumFractionDigits: 6, maximumFractionDigits: 6 })}`

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Results</h2>

      <div className="mt-4 rounded-lg border border-slate-100 bg-slate-50 p-4">
        <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
          {result.response || '(empty response)'}
        </p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <Stat label="Input Tokens" value={result.input_tokens?.toLocaleString()} />
        <Stat label="Output Tokens" value={result.output_tokens?.toLocaleString()} />
        <Stat label="Total Tokens" value={result.total_tokens?.toLocaleString()} />
        <Stat label="Estimated Cost" value={formatCost(result.estimated_cost)} />
        <Stat label="Response Time" value={`${result.response_time_ms} ms`} />
      </div>
    </div>
  )
}
