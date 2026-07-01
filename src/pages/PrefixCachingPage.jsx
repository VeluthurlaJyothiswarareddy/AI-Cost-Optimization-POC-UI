import { useState } from 'react'
import PrefixCacheComparisonWidget from '../components/prefix-cache/PrefixCacheComparisonWidget'
import PrefixCacheForm from '../components/prefix-cache/PrefixCacheForm'
import PrefixCacheMetricsCards from '../components/prefix-cache/PrefixCacheMetricsCards'
import PrefixCacheResultsCard from '../components/prefix-cache/PrefixCacheResultsCard'
import { usePrefixCacheMetrics } from '../hooks/usePrefixCacheMetrics'
import { sendPrefixCacheChat } from '../services/prefixCacheApi'

const DEFAULT_SYSTEM_PROMPT =
  'You are an expert Redis instructor. Always be concise, technical, and structured in your answers.'

export default function PrefixCachingPage() {
  const [systemPrompt, setSystemPrompt] = useState(DEFAULT_SYSTEM_PROMPT)
  const [userPrompt, setUserPrompt] = useState('Explain Redis')
  const [model, setModel] = useState('openai/gpt-4o-mini')
  const [maxTokens, setMaxTokens] = useState(300)
  const [result, setResult] = useState(null)
  const [chatLoading, setChatLoading] = useState(false)
  const [chatError, setChatError] = useState(null)

  const [withoutCache, setWithoutCache] = useState(null)
  const [withCache, setWithCache] = useState(null)
  const [comparisonLoading, setComparisonLoading] = useState(false)
  const [comparisonError, setComparisonError] = useState(null)

  const [refreshKey, setRefreshKey] = useState(0)
  const { metrics, loading: metricsLoading } = usePrefixCacheMetrics(refreshKey)

  const refreshData = () => setRefreshKey((k) => k + 1)

  const handleGenerate = async () => {
    if (!systemPrompt.trim() || !userPrompt.trim()) return

    setChatLoading(true)
    setChatError(null)

    try {
      const data = await sendPrefixCacheChat({
        system_prompt: systemPrompt.trim(),
        user_prompt: userPrompt.trim(),
        model,
        max_tokens: maxTokens,
      })
      setResult(data)
      refreshData()
    } catch (err) {
      setChatError(err.message)
    } finally {
      setChatLoading(false)
    }
  }

  const handleRunComparison = async () => {
    if (!systemPrompt.trim() || !userPrompt.trim()) return

    setComparisonLoading(true)
    setComparisonError(null)
    setWithoutCache(null)
    setWithCache(null)

    try {
      const first = await sendPrefixCacheChat({
        system_prompt: systemPrompt.trim(),
        user_prompt: userPrompt.trim(),
        model,
        max_tokens: maxTokens,
      })

      const second = await sendPrefixCacheChat({
        system_prompt: systemPrompt.trim(),
        user_prompt: `${userPrompt.trim()} (follow-up)`,
        model,
        max_tokens: maxTokens,
      })

      setWithoutCache(first)
      setWithCache(second)
      setResult(second)
      refreshData()
    } catch (err) {
      setComparisonError(err.message)
    } finally {
      setComparisonLoading(false)
    }
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Prompt Prefix Caching
          </h1>
          <p className="mt-2 max-w-3xl text-slate-600">
            Reuse cached system prompt prefixes to reduce input token costs. The SHA256 hash of
            your system prompt is tracked — first request is a miss, subsequent requests with the
            same prefix are cache hits.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        <PrefixCacheMetricsCards metrics={metrics} loading={metricsLoading} />

        <PrefixCacheForm
          systemPrompt={systemPrompt}
          setSystemPrompt={setSystemPrompt}
          userPrompt={userPrompt}
          setUserPrompt={setUserPrompt}
          model={model}
          setModel={setModel}
          maxTokens={maxTokens}
          setMaxTokens={setMaxTokens}
          onSubmit={handleGenerate}
          loading={chatLoading}
          error={chatError}
        />

        <PrefixCacheResultsCard result={result} loading={chatLoading} />

        <PrefixCacheComparisonWidget
          withoutCache={withoutCache}
          withCache={withCache}
          loading={comparisonLoading}
          error={comparisonError}
          onRunComparison={handleRunComparison}
          disabled={!systemPrompt.trim() || !userPrompt.trim() || chatLoading}
        />
      </main>
    </div>
  )
}
