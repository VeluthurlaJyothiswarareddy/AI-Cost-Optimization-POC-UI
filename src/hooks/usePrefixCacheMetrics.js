import { useCallback, useEffect, useState } from 'react'
import { fetchPrefixCacheMetrics } from '../services/prefixCacheApi'

export function usePrefixCacheMetrics(refreshKey = 0) {
  const [metrics, setMetrics] = useState({
    cache_hits: 0,
    cache_misses: 0,
    hit_rate: 0,
    tokens_saved: 0,
    cost_saved: 0,
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchPrefixCacheMetrics()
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
