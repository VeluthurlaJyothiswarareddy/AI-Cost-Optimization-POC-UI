import api from './api'

export const register = async ({ email, password }) => {
  const { data } = await api.post('/api/auth/register', { email, password })
  return data
}

export const login = async ({ email, password }) => {
  const { data } = await api.post('/api/auth/login', { email, password })
  return data
}

export const logout = async () => {
  const { data } = await api.post('/api/auth/logout')
  return data
}
