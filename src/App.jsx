import { useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import Dashboard from './pages/Dashboard'
import LoginPage from './pages/LoginPage'
import ModelTieringPage from './pages/ModelTieringPage'
import PrefixCachingPage from './pages/PrefixCachingPage'
import RegisterPage from './pages/RegisterPage'
import { logout as logoutApi } from './services/authApi'
import {
  clearAuthSession,
  getStoredUser,
  isAuthenticated,
  setAuthSession,
} from './services/authStorage'

function RequireAuth({ isLoggedIn, children }) {
  return isLoggedIn ? children : <Navigate to="/login" replace />
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(isAuthenticated())
  const [user, setUser] = useState(getStoredUser())

  const handleLogin = (authData) => {
    setAuthSession({
      accessToken: authData.access_token,
      user: authData.user,
    })
    setUser(authData.user)
    setIsLoggedIn(true)
  }

  const handleLogout = async () => {
    try {
      await logoutApi()
    } catch {
      // Clear local session even if the logout API call fails.
    }
    clearAuthSession()
    setUser(null)
    setIsLoggedIn(false)
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={
            isLoggedIn ? (
              <Navigate to="/" replace />
            ) : (
              <LoginPage onLogin={handleLogin} />
            )
          }
        />
        <Route
          path="/register"
          element={isLoggedIn ? <Navigate to="/" replace /> : <RegisterPage />}
        />

        <Route element={<AppLayout onLogout={handleLogout} user={user} />}>
          <Route
            index
            element={
              <RequireAuth isLoggedIn={isLoggedIn}>
                <Dashboard />
              </RequireAuth>
            }
          />
          <Route
            path="prefix-cache"
            element={
              <RequireAuth isLoggedIn={isLoggedIn}>
                <PrefixCachingPage />
              </RequireAuth>
            }
          />
          <Route
            path="model-tiering"
            element={
              <RequireAuth isLoggedIn={isLoggedIn}>
                <ModelTieringPage />
              </RequireAuth>
            }
          />
          <Route path="logout" element={<Navigate to="/login" replace />} />
          <Route
            path="*"
            element={
              isLoggedIn ? <Navigate to="/" replace /> : <Navigate to="/login" replace />
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
