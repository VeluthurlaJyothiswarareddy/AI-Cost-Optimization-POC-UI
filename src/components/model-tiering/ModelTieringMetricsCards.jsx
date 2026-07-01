function MetricCard({ label, value, loading, accent = 'indigo' }) {
  const accentClasses = {
    indigo: 'border-indigo-200 bg-indigo-50 text-indigo-700',
    emerald: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    amber: 'border-amber-200 bg-amber-50 text-amber-700',
    violet: 'border-violet-200 bg-violet-50 text-violet-700',
    sky: 'border-sky-200 bg-sky-50 text-sky-700',
    orange: 'border-orange-200 bg-orange-50 text-orange-700',
  }

  return (
    <div className={`rounded-xl border p-5 shadow-sm ${accentClasses[accent]}`}>
      <p className="text-sm font-medium opacity-80">{label}</p>
      <p className="mt-2 text-2xl font-bold tracking-tight">
        {loading ? (
          <span className="inline-block h-7 w-24 animate-pulse rounded bg-white/60" />
        ) : (
          value
        )}
      </p>
    </div>
  )
}

export default function ModelTieringMetricsCards({ metrics, loading }) {
  const formatCost = (cost) =>
    `$${Number(cost).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}`

  const formatNumber = (num) => Number(num).toLocaleString()

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      <MetricCard
        label="Total Requests"
        value={formatNumber(metrics.total_requests)}
        loading={loading}
        accent="indigo"
      />
      <MetricCard
        label="Small Tier Requests"
        value={formatNumber(metrics.small_tier_requests)}
        loading={loading}
        accent="emerald"
      />
      <MetricCard
        label="Medium Tier Requests"
        value={formatNumber(metrics.medium_tier_requests)}
        loading={loading}
        accent="sky"
      />
      <MetricCard
        label="Large Tier Requests"
        value={formatNumber(metrics.large_tier_requests)}
        loading={loading}
        accent="violet"
      />
      <MetricCard
        label="Total Cost"
        value={formatCost(metrics.actual_total_cost)}
        loading={loading}
        accent="amber"
      />
      <MetricCard
        label="Estimated Savings"
        value={formatCost(metrics.total_savings)}
        loading={loading}
        accent="orange"
      />
    </div>
  )
}
