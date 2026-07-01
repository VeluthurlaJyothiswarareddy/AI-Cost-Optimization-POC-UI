const PREMIUM_MODEL = 'anthropic/claude-sonnet-4.6'

function formatCost(cost) {
  if (cost == null) return '—'
  return `$${Number(cost).toLocaleString(undefined, { minimumFractionDigits: 4, maximumFractionDigits: 6 })}`
}

function calculateSavingsPercent(premiumCost, actualCost) {
  if (!premiumCost || premiumCost <= 0) return 0
  return Math.max(0, Math.round(((premiumCost - actualCost) / premiumCost) * 100))
}

export default function ModelTieringComparisonWidget({ result, loading }) {
  if (loading) {
    return (
      <div className="rounded-xl border border-orange-200 bg-gradient-to-br from-orange-50 to-amber-50 p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-orange-900">Cost Comparison</h2>
        <div className="mt-4 h-24 animate-pulse rounded-lg bg-white/60" />
      </div>
    )
  }

  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-orange-200 bg-orange-50/50 p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-orange-900">Cost Comparison</h2>
        <p className="mt-3 text-sm text-orange-700">
          Premium vs routed model cost comparison will appear after routing.
        </p>
      </div>
    )
  }

  const savingsPct = calculateSavingsPercent(result.premium_model_cost, result.actual_cost)

  return (
    <div className="rounded-xl border border-orange-200 bg-gradient-to-br from-orange-50 to-amber-50 p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-orange-900">Cost Comparison</h2>
      <p className="mt-1 text-sm text-orange-700">
        Hypothetical cost if every request used {PREMIUM_MODEL} vs actual routed cost.
      </p>

      <div className="mt-5 overflow-x-auto rounded-lg border border-orange-100 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Metric
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Premium Model
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Routed Model
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            <tr>
              <td className="px-6 py-4 text-sm font-medium text-slate-700">Model</td>
              <td className="px-6 py-4 text-sm text-slate-600">{PREMIUM_MODEL}</td>
              <td className="px-6 py-4 text-sm font-semibold text-slate-900">
                {result.selected_model}
              </td>
            </tr>
            <tr>
              <td className="px-6 py-4 text-sm font-medium text-slate-700">Cost</td>
              <td className="px-6 py-4 text-sm text-slate-900">
                {formatCost(result.premium_model_cost)}
              </td>
              <td className="px-6 py-4 text-sm font-semibold text-emerald-700">
                {formatCost(result.actual_cost)}
              </td>
            </tr>
            <tr className="bg-emerald-50/50">
              <td className="px-6 py-4 text-sm font-medium text-slate-700">Savings</td>
              <td className="px-6 py-4 text-sm text-slate-400">—</td>
              <td className="px-6 py-4 text-sm font-bold text-emerald-700">
                {savingsPct}% ({formatCost(result.savings)})
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
