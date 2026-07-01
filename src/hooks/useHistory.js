import { useCallback, useEffect, useState } from 'react'
import { fetchHistory } from '../services/api'

export function useHistory(refreshKey = 0) {
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const normalizeHistory = (data) => {
    if (Array.isArray(data)) return data
    if (Array.isArray(data?.history)) return data.history
    return []
  }

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchHistory()
      setHistory(normalizeHistory(data))
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load, refreshKey])

  return { history, loading, error, reload: load }
}
