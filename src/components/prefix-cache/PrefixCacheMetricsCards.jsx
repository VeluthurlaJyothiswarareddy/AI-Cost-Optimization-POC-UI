function MetricCard({ label, value, loading, accent = 'indigo' }) {
  const accentClasses = {
    indigo: 'border-indigo-200 bg-indigo-50 text-indigo-700',
    emerald: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    amber: 'border-amber-200 bg-amber-50 text-amber-700',
    violet: 'border-violet-200 bg-violet-50 text-violet-700',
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

export default function PrefixCacheMetricsCards({ metrics, loading }) {
  const formatCost = (cost) =>
    `$${Number(cost).toLocaleString(undefined, { minimumFractionDigits: 4, maximumFractionDigits: 6 })}`

  const formatNumber = (num) => Number(num).toLocaleString()

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
      <MetricCard
        label="Cache Hits"
        value={formatNumber(metrics.cache_hits)}
        loading={loading}
        accent="emerald"
      />
      <MetricCard
        label="Cache Misses"
        value={formatNumber(metrics.cache_misses)}
        loading={loading}
        accent="rose"
      />
      <MetricCard
        label="Hit Rate"
        value={`${metrics.hit_rate}%`}
        loading={loading}
        accent="indigo"
      />
      <MetricCard
        label="Tokens Saved"
        value={formatNumber(metrics.tokens_saved)}
        loading={loading}
        accent="violet"
      />
      <MetricCard
        label="Cost Saved"
        value={formatCost(metrics.cost_saved)}
        loading={loading}
        accent="amber"
      />
    </div>
  )
}
