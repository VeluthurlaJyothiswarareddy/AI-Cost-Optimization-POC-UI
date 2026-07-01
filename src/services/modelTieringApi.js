import api from './api'

export const sendModelTieringChat = async ({ prompt }) => {
  const { data } = await api.post('/api/model-tiering/chat', { prompt })
  return data
}

export const fetchModelTieringMetrics = async () => {
  const { data } = await api.get('/api/model-tiering/metrics')
  return data
}

export const fetchModelTieringHistory = async (limit = 50) => {
  const { data } = await api.get('/api/model-tiering/history', { params: { limit } })
  return data
}
