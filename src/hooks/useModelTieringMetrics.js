import { useCallback, useEffect, useState } from 'react'
import { fetchModelTieringMetrics } from '../services/modelTieringApi'

export function useModelTieringMetrics(refreshKey = 0) {
  const [metrics, setMetrics] = useState({
    total_requests: 0,
    small_tier_requests: 0,
    medium_tier_requests: 0,
    large_tier_requests: 0,
    actual_total_cost: 0,
    premium_model_total_cost: 0,
    total_savings: 0,
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchModelTieringMetrics()
      setMetrics(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load, refreshKey])

  return { metrics, loading, error, reload: load }
}
