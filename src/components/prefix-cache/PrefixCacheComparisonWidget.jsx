function formatCost(cost) {
  if (cost == null) return '—'
  return `$${Number(cost).toLocaleString(undefined, { minimumFractionDigits: 6, maximumFractionDigits: 6 })}`
}

export default function PrefixCacheComparisonWidget({
  withoutCache,
  withCache,
  loading,
  error,
  onRunComparison,
  disabled,
}) {
  const prefixSavings = withoutCache?.prefix_tokens
    ? formatCost(withCache?.cost_saved || 0)
    : '—'

  return (
    <div className="rounded-xl border border-teal-200 bg-gradient-to-br from-teal-50 to-cyan-50 p-6 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-teal-900">Without Cache vs With Cache</h2>
          <p className="mt-1 text-sm text-teal-700">
            Sends the same system prompt twice — first request is a miss, second is a hit.
          </p>
        </div>
        <button
          type="button"
          onClick={onRunComparison}
          disabled={disabled || loading}
          className="shrink-0 rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? 'Running comparison…' : 'Run Comparison'}
        </button>
      </div>

      {error && (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-teal-100 bg-white p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Without Cache (1st request)
          </p>
          {loading && !withoutCache ? (
            <div className="mt-2 h-8 w-24 animate-pulse rounded bg-slate-200" />
          ) : (
            <>
              <p className="mt-2 text-2xl font-bold text-slate-900">
                {formatCost(withoutCache?.estimated_cost)}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {withoutCache
                  ? `Cache miss · ${withoutCache.input_tokens} input tokens`
                  : 'Not run yet'}
              </p>
            </>
          )}
        </div>

        <div className="rounded-lg border border-teal-100 bg-white p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            With Cache (2nd request)
          </p>
          {loading && !withCache ? (
            <div className="mt-2 h-8 w-24 animate-pulse rounded bg-slate-200" />
          ) : (
            <>
              <p className="mt-2 text-2xl font-bold text-emerald-700">
                {formatCost(
                  withCache != null
                    ? Math.max(0, withCache.estimated_cost - (withCache.cost_saved || 0))
                    : null
                )}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {withCache
                  ? `Cache hit · saved ${withCache.tokens_saved} prefix tokens (${prefixSavings})`
                  : 'Not run yet'}
              </p>
            </>
          )}
        </div>

        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
            Prefix Savings
          </p>
          {loading && !withCache ? (
            <div className="mt-2 h-8 w-16 animate-pulse rounded bg-emerald-200" />
          ) : withCache?.cache_hit ? (
            <>
              <p className="mt-2 text-2xl font-bold text-emerald-700">
                {formatCost(withCache.cost_saved)}
              </p>
              <p className="mt-1 text-xs text-emerald-600">
                {withCache.tokens_saved} tokens saved on prefix
              </p>
            </>
          ) : (
            <p className="mt-2 text-sm text-emerald-700">Run comparison to see savings</p>
          )}
        </div>
      </div>
    </div>
  )
}
