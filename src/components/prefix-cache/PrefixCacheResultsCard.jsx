function Stat({ label, value, highlight = false }) {
  return (
    <div
      className={`rounded-lg px-4 py-3 ${
        highlight ? 'bg-emerald-50 ring-1 ring-emerald-200' : 'bg-slate-50'
      }`}
    >
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
      <p
        className={`mt-1 text-sm font-semibold ${
          highlight ? 'text-emerald-700' : 'text-slate-900'
        }`}
      >
        {value}
      </p>
    </div>
  )
}

function formatCost(cost) {
  return `$${Number(cost).toLocaleString(undefined, { minimumFractionDigits: 6, maximumFractionDigits: 6 })}`
}

export default function PrefixCacheResultsCard({ result, loading }) {
  if (loading) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Results</h2>
        <div className="mt-4 space-y-3">
          <div className="h-4 w-full animate-pulse rounded bg-slate-200" />
          <div className="h-4 w-5/6 animate-pulse rounded bg-slate-200" />
        </div>
      </div>
    )
  }

  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Results</h2>
        <p className="mt-3 text-sm text-slate-500">
          Send a request to see cache status, token savings, and the LLM response.
        </p>
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-lg font-semibold text-slate-900">Results</h2>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            result.cache_hit
              ? 'bg-emerald-100 text-emerald-700'
              : 'bg-amber-100 text-amber-700'
          }`}
        >
          {result.cache_hit ? 'Cache Hit' : 'Cache Miss'}
        </span>
      </div>

      <p className="mt-2 truncate font-mono text-xs text-slate-400" title={result.prompt_hash}>
        Hash: {result.prompt_hash}
      </p>

      <div className="mt-4 rounded-lg border border-slate-100 bg-slate-50 p-4">
        <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
          {result.response || '(empty response)'}
        </p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-8">
        <Stat label="Prefix Tokens" value={result.prefix_tokens?.toLocaleString()} />
        <Stat
          label="Tokens Saved"
          value={result.tokens_saved?.toLocaleString()}
          highlight={result.cache_hit}
        />
        <Stat
          label="Cost Saved"
          value={formatCost(result.cost_saved)}
          highlight={result.cache_hit}
        />
        <Stat label="Input Tokens" value={result.input_tokens?.toLocaleString()} />
        <Stat label="Output Tokens" value={result.output_tokens?.toLocaleString()} />
        <Stat label="Total Tokens" value={result.total_tokens?.toLocaleString()} />
        <Stat label="Estimated Cost" value={formatCost(result.estimated_cost)} />
        <Stat label="Response Time" value={`${result.response_time_ms} ms`} />
      </div>
    </div>
  )
}
