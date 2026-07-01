const MODELS = [
  { value: 'openai/gpt-4o-mini', label: 'OpenAI GPT-4o Mini' },
  { value: 'anthropic/claude-3-haiku', label: 'Anthropic Claude 3 Haiku' },
  { value: 'google/gemini-2.5-flash', label: 'Google Gemini 2.5 Flash' },
]

export default function PrefixCacheForm({
  systemPrompt,
  setSystemPrompt,
  userPrompt,
  setUserPrompt,
  model,
  setModel,
  maxTokens,
  setMaxTokens,
  onSubmit,
  loading,
  error,
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="space-y-5">
        <div>
          <label htmlFor="systemPrompt" className="block text-sm font-medium text-slate-700">
            System Prompt (cached prefix)
          </label>
          <textarea
            id="systemPrompt"
            rows={3}
            value={systemPrompt}
            onChange={(e) => setSystemPrompt(e.target.value)}
            placeholder="You are an expert Redis instructor. Always be concise and technical."
            className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm shadow-sm focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200"
          />
          <p className="mt-1 text-xs text-slate-500">
            SHA256 hash of this prompt is used for cache lookup.
          </p>
        </div>

        <div>
          <label htmlFor="userPrompt" className="block text-sm font-medium text-slate-700">
            User Prompt
          </label>
          <textarea
            id="userPrompt"
            rows={3}
            value={userPrompt}
            onChange={(e) => setUserPrompt(e.target.value)}
            placeholder="Enter your prompt here..."
            className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm shadow-sm focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200"
          />
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label htmlFor="prefixModel" className="block text-sm font-medium text-slate-700">
              Model
            </label>
            <select
              id="prefixModel"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm shadow-sm focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200"
            >
              {MODELS.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="prefixMaxTokens" className="block text-sm font-medium text-slate-700">
                Max Output Tokens
              </label>
              <span className="rounded-full bg-violet-100 px-3 py-0.5 text-sm font-semibold text-violet-700">
                {maxTokens}
              </span>
            </div>
            <input
              id="prefixMaxTokens"
              type="range"
              min={50}
              max={2000}
              step={10}
              value={maxTokens}
              onChange={(e) => setMaxTokens(Number(e.target.value))}
              className="mt-3 w-full accent-violet-600"
            />
            <div className="mt-1 flex justify-between text-xs text-slate-400">
              <span>50</span>
              <span>2000</span>
            </div>
          </div>
        </div>

        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <button
          type="button"
          onClick={onSubmit}
          disabled={loading || !systemPrompt.trim() || !userPrompt.trim()}
          className="w-full rounded-lg bg-violet-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-8"
        >
          {loading ? 'Generating…' : 'Generate Response'}
        </button>
      </div>
    </div>
  )
}
