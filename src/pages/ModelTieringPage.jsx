import { useState } from 'react'
import ModelTieringComparisonWidget from '../components/model-tiering/ModelTieringComparisonWidget'
import ModelTieringHistoryTable from '../components/model-tiering/ModelTieringHistoryTable'
import ModelTieringMetricsCards from '../components/model-tiering/ModelTieringMetricsCards'
import ModelTieringPromptForm from '../components/model-tiering/ModelTieringPromptForm'
import ModelTieringResponseCard from '../components/model-tiering/ModelTieringResponseCard'
import RouterDecisionCard from '../components/model-tiering/RouterDecisionCard'
import { useModelTieringHistory } from '../hooks/useModelTieringHistory'
import { useModelTieringMetrics } from '../hooks/useModelTieringMetrics'
import { sendModelTieringChat } from '../services/modelTieringApi'

export default function ModelTieringPage() {
  const [prompt, setPrompt] = useState('Explain Redis')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const [refreshKey, setRefreshKey] = useState(0)
  const { metrics, loading: metricsLoading } = useModelTieringMetrics(refreshKey)
  const { history, loading: historyLoading, error: historyError } =
    useModelTieringHistory(refreshKey)

  const refreshData = () => setRefreshKey((k) => k + 1)

  const handleAnalyzeAndRoute = async () => {
    if (!prompt.trim()) return

    setLoading(true)
    setError(null)

    try {
      const data = await sendModelTieringChat({ prompt: prompt.trim() })
      setResult(data)
      refreshData()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Model Tiering</h1>
          <p className="mt-2 max-w-3xl text-slate-600">
            Automatically route requests to the most cost-effective LLM based on prompt
            complexity. Simple queries use small models, complex engineering tasks use large
            models — reducing cost vs always using a premium model.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        <ModelTieringMetricsCards metrics={metrics} loading={metricsLoading} />

        <ModelTieringPromptForm
          prompt={prompt}
          setPrompt={setPrompt}
          onSubmit={handleAnalyzeAndRoute}
          loading={loading}
          error={error}
        />

        <RouterDecisionCard result={result} loading={loading} />

        <ModelTieringResponseCard result={result} loading={loading} />

        <ModelTieringComparisonWidget result={result} loading={loading} />

        <ModelTieringHistoryTable
          history={history}
          loading={historyLoading}
          error={historyError}
        />
      </main>
    </div>
  )
}
