function MetricCard({ label, value, loading, accent = 'indigo' }) {
  const accentClasses = {
    indigo: 'border-indigo-200 bg-indigo-50 text-indigo-700',
    emerald: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    amber: 'border-amber-200 bg-amber-50 text-amber-700',
    rose: 'border-rose-200 bg-rose-50 text-rose-700',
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

export default function MetricsCards({ metrics, loading }) {
  const formatCost = (cost) =>
    `$${Number(cost).toLocaleString(undefined, { minimumFractionDigits: 4, maximumFractionDigits: 4 })}`

  const formatNumber = (num) => Number(num).toLocaleString()

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <MetricCard
        label="Total Requests"
        value={formatNumber(metrics.total_requests)}
        loading={loading}
        accent="indigo"
      />
      <MetricCard
        label="Total Tokens"
        value={formatNumber(metrics.total_tokens)}
        loading={loading}
        accent="emerald"
      />
      <MetricCard
        label="Total Cost"
        value={formatCost(metrics.total_cost)}
        loading={loading}
        accent="amber"
      />
      <MetricCard
        label="Average Tokens"
        value={formatNumber(metrics.average_tokens)}
        loading={loading}
        accent="rose"
      />
    </div>
  )
}
