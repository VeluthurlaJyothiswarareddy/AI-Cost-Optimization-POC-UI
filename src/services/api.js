import axios from 'axios'
import { clearAuthSession, getStoredToken } from './authStorage'

const api = axios.create({
  // baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
  baseURL: 'https://ai-cost-optimizer-backend.vercel.app/',
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = getStoredToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && !error.config?.url?.includes('/api/auth/')) {
      clearAuthSession()
      if (window.location.pathname !== '/login') {
        window.location.href = '/login'
      }
    }

    const detail = error.response?.data?.detail
    let message = error.message || 'An unexpected error occurred'

    if (typeof detail === 'string') {
      message = detail
    } else if (Array.isArray(detail)) {
      message = detail.map((item) => item.msg || JSON.stringify(item)).join(', ')
    }

    return Promise.reject(new Error(message))
  }
)

export const sendChat = async ({ prompt, model, max_tokens }) => {
  const { data } = await api.post('/api/chat', { prompt, model, max_tokens })
  return data
}

export const fetchHistory = async (limit = 50) => {
  const { data } = await api.get('/api/history', { params: { limit } })
  return data
}

export const fetchMetrics = async () => {
  const { data } = await api.get('/api/metrics')
  return data
}

export default api
