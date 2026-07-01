const TIER_STYLES = {
  SMALL: 'bg-emerald-100 text-emerald-800 ring-emerald-200',
  MEDIUM: 'bg-sky-100 text-sky-800 ring-sky-200',
  LARGE: 'bg-violet-100 text-violet-800 ring-violet-200',
}

export default function RouterDecisionCard({ result, loading }) {
  if (loading) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Router Decision</h2>
        <div className="mt-4 space-y-3">
          <div className="h-4 w-3/4 animate-pulse rounded bg-slate-200" />
          <div className="h-4 w-1/2 animate-pulse rounded bg-slate-200" />
        </div>
      </div>
    )
  }

  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Router Decision</h2>
        <p className="mt-3 text-sm text-slate-500">
          Submit a prompt to see which model tier was selected and why.
        </p>
      </div>
    )
  }

  const tierStyle = TIER_STYLES[result.tier] || 'bg-slate-100 text-slate-800 ring-slate-200'

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Router Decision</h2>

      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-lg bg-slate-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Selected Model
          </p>
          <p className="mt-2 break-all text-sm font-semibold text-slate-900">
            {result.selected_model}
          </p>
        </div>

        <div className="rounded-lg bg-slate-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Tier</p>
          <span
            className={`mt-2 inline-block rounded-full px-3 py-1 text-sm font-bold ring-1 ${tierStyle}`}
          >
            {result.tier}
          </span>
        </div>

        <div className="rounded-lg bg-slate-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Reason</p>
          <p className="mt-2 text-sm font-medium text-slate-800">{result.routing_reason}</p>
        </div>
      </div>
    </div>
  )
}
