export default function ModelTieringResponseCard({ result, loading }) {
  if (loading) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">LLM Response</h2>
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
        <h2 className="text-lg font-semibold text-slate-900">LLM Response</h2>
        <p className="mt-3 text-sm text-slate-500">
          The routed model response will appear here after analysis.
        </p>
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-slate-900">LLM Response</h2>
        <span className="text-xs text-slate-500">{result.response_time_ms} ms</span>
      </div>

      <div className="mt-4 rounded-lg border border-slate-100 bg-slate-50 p-4">
        <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
          {result.response || '(empty response)'}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-500">
        <span>Input: {result.input_tokens?.toLocaleString()} tokens</span>
        <span>Output: {result.output_tokens?.toLocaleString()} tokens</span>
        <span>Total: {result.total_tokens?.toLocaleString()} tokens</span>
      </div>
    </div>
  )
}
