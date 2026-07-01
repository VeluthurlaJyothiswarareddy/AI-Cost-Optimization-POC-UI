export default function ModelTieringPromptForm({ prompt, setPrompt, onSubmit, loading, error }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="space-y-5">
        <div>
          <label htmlFor="tierPrompt" className="block text-sm font-medium text-slate-700">
            Prompt
          </label>
          <textarea
            id="tierPrompt"
            rows={4}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Explain Redis"
            className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
          />
        </div>

        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <button
          type="button"
          onClick={onSubmit}
          disabled={loading || !prompt.trim()}
          className="w-full rounded-lg bg-sky-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-8"
        >
          {loading ? 'Analyzing…' : 'Analyze & Route'}
        </button>
      </div>
    </div>
  )
}
