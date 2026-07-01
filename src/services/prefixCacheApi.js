import api from './api'

export const sendPrefixCacheChat = async ({
  system_prompt,
  user_prompt,
  model,
  max_tokens,
}) => {
  const { data } = await api.post('/api/prefix-cache/chat', {
    system_prompt,
    user_prompt,
    model,
    max_tokens,
  })
  return data
}

export const fetchPrefixCacheMetrics = async () => {
  const { data } = await api.get('/api/prefix-cache/metrics')
  return data
}
