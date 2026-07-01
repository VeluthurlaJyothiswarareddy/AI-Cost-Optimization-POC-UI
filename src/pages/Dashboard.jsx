import { useState } from 'react'
import ComparisonWidget from '../components/ComparisonWidget'
import HistoryTable from '../components/HistoryTable'
import MetricsCards from '../components/MetricsCards'
import PromptForm from '../components/PromptForm'
import ResultsCard from '../components/ResultsCard'
import { useHistory } from '../hooks/useHistory'
import { useMetrics } from '../hooks/useMetrics'
import { sendChat } from '../services/api'

const COMPARISON_LOW = 100
const COMPARISON_HIGH = 500

export default function Dashboard() {
  const [prompt, setPrompt] = useState('')
  const [model, setModel] = useState('openai/gpt-4o-mini')
  const [maxTokens, setMaxTokens] = useState(300)
  const [result, setResult] = useState(null)
  const [chatLoading, setChatLoading] = useState(false)
  const [chatError, setChatError] = useState(null)

  const [comparisonLow, setComparisonLow] = useState(null)
  const [comparisonHigh, setComparisonHigh] = useState(null)
  const [comparisonLoading, setComparisonLoading] = useState(false)
  const [comparisonError, setComparisonError] = useState(null)

  const [refreshKey, setRefreshKey] = useState(0)
  const { metrics, loading: metricsLoading } = useMetrics(refreshKey)
  const { history, loading: historyLoading, error: historyError } = useHistory(refreshKey)

  const refreshData = () => setRefreshKey((k) => k + 1)

  const handleGenerate = async () => {
    if (!prompt.trim()) return

    setChatLoading(true)
    setChatError(null)

    try {
      const data = await sendChat({
        prompt: prompt.trim(),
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
    if (!prompt.trim()) return

    setComparisonLoading(true)
    setComparisonError(null)
    setComparisonLow(null)
    setComparisonHigh(null)

    try {
      const [low, high] = await Promise.all([
        sendChat({ prompt: prompt.trim(), model, max_tokens: COMPARISON_LOW }),
        sendChat({ prompt: prompt.trim(), model, max_tokens: COMPARISON_HIGH }),
      ])
      setComparisonLow(low)
      setComparisonHigh(high)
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
            Max Token Optimization
          </h1>
          <p className="mt-2 max-w-3xl text-slate-600">
            Demonstrate how setting a lower <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm">max_tokens</code>{' '}
            limit reduces output tokens and estimated LLM cost via OpenRouter.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        <MetricsCards metrics={metrics} loading={metricsLoading} />

        <PromptForm
          prompt={prompt}
          setPrompt={setPrompt}
          model={model}
          setModel={setModel}
          maxTokens={maxTokens}
          setMaxTokens={setMaxTokens}
          onSubmit={handleGenerate}
          loading={chatLoading}
          error={chatError}
        />

        <ResultsCard result={result} loading={chatLoading} />

        <ComparisonWidget
          lowResult={comparisonLow}
          highResult={comparisonHigh}
          lowTokens={COMPARISON_LOW}
          highTokens={COMPARISON_HIGH}
          loading={comparisonLoading}
          error={comparisonError}
          onRunComparison={handleRunComparison}
          disabled={!prompt.trim() || chatLoading}
        />

        <HistoryTable history={history} loading={historyLoading} error={historyError} />
      </main>
    </div>
  )
}
