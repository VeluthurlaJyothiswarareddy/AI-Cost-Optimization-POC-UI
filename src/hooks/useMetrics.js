import { useCallback, useEffect, useState } from 'react'
import { fetchMetrics } from '../services/api'

export function useMetrics(refreshKey = 0) {
  const [metrics, setMetrics] = useState({
    total_requests: 0,
    total_tokens: 0,
    average_tokens: 0,
    total_cost: 0,
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchMetrics()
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
