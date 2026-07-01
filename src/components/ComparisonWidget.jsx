function formatCost(cost) {
  if (cost == null) return '—'
  return `$${Number(cost).toLocaleString(undefined, { minimumFractionDigits: 6, maximumFractionDigits: 6 })}`
}

function calculateSavings(lowCost, highCost) {
  if (!highCost || highCost <= 0) return 0
  const savings = ((highCost - lowCost) / highCost) * 100
  return Math.max(0, Math.round(savings))
}

export default function ComparisonWidget({
  lowResult,
  highResult,
  lowTokens,
  highTokens,
  loading,
  error,
  onRunComparison,
  disabled,
}) {
  const savings = calculateSavings(lowResult?.estimated_cost, highResult?.estimated_cost)

  return (
    <div className="rounded-xl border border-violet-200 bg-gradient-to-br from-violet-50 to-indigo-50 p-6 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-violet-900">Cost Comparison</h2>
          <p className="mt-1 text-sm text-violet-700">
            Compare the same prompt at {lowTokens} vs {highTokens} max tokens to see potential savings.
          </p>
        </div>
        <button
          type="button"
          onClick={onRunComparison}
          disabled={disabled || loading}
          className="shrink-0 rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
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
        <div className="rounded-lg border border-violet-100 bg-white p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            {lowTokens} max tokens
          </p>
          {loading && !lowResult ? (
            <div className="mt-2 h-8 w-24 animate-pulse rounded bg-slate-200" />
          ) : (
            <>
              <p className="mt-2 text-2xl font-bold text-slate-900">
                {formatCost(lowResult?.estimated_cost)}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {lowResult
                  ? `${lowResult.output_tokens} output tokens · ${lowResult.response_time_ms} ms`
                  : 'Not run yet'}
              </p>
            </>
          )}
        </div>

        <div className="rounded-lg border border-violet-100 bg-white p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            {highTokens} max tokens
          </p>
          {loading && !highResult ? (
            <div className="mt-2 h-8 w-24 animate-pulse rounded bg-slate-200" />
          ) : (
            <>
              <p className="mt-2 text-2xl font-bold text-slate-900">
                {formatCost(highResult?.estimated_cost)}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {highResult
                  ? `${highResult.output_tokens} output tokens · ${highResult.response_time_ms} ms`
                  : 'Not run yet'}
              </p>
            </>
          )}
        </div>

        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Savings</p>
          {loading && !lowResult && !highResult ? (
            <div className="mt-2 h-8 w-16 animate-pulse rounded bg-emerald-200" />
          ) : lowResult && highResult ? (
            <>
              <p className="mt-2 text-2xl font-bold text-emerald-700">{savings}%</p>
              <p className="mt-1 text-xs text-emerald-600">
                Save {formatCost(highResult.estimated_cost - lowResult.estimated_cost)} per request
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
