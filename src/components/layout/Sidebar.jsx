import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

const NAV_ITEMS = [
  {
    to: '/',
    label: 'Max Token Optimization',
    description: 'Limit output tokens to reduce cost',
  },
  {
    to: '/prefix-cache',
    label: 'Prompt Prefix Cache',
    description: 'Reuse cached system prompts',
  },
  {
    to: '/model-tiering',
    label: 'Model Tiering',
    description: 'Route by prompt complexity',
  },
]

export default function Sidebar({ onLogout, user }) {
  const navigate = useNavigate()
  const [loggingOut, setLoggingOut] = useState(false)

  const handleLogout = async () => {
    setLoggingOut(true)
    try {
      await onLogout?.()
    } finally {
      setLoggingOut(false)
      navigate('/login', { replace: true })
    }
  }

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col overflow-hidden border-r border-slate-200 bg-white">
      <div className="shrink-0 border-b border-slate-200 px-5 py-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
          AI Cost Optimizer
        </p>
        <p className="mt-1 text-sm text-slate-500">Cost optimization POC</p>
      </div>

      <nav className="min-h-0 flex-1 space-y-1 overflow-hidden p-3">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `block rounded-lg px-4 py-3 transition ${
                isActive
                  ? 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200'
                  : 'text-slate-700 hover:bg-slate-50'
              }`
            }
          >
            <p className="text-sm font-semibold">{item.label}</p>
            <p className="mt-0.5 text-xs text-slate-500">{item.description}</p>
          </NavLink>
        ))}
      </nav>

      <div className="shrink-0 border-t border-slate-200 p-4">
        {user?.email && (
          <div className="mb-3 rounded-lg bg-slate-50 px-3 py-2">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Signed in as
            </p>
            <p className="mt-1 truncate text-sm font-medium text-slate-800">{user.email}</p>
          </div>
        )}
        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="w-full rounded-lg bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loggingOut ? 'Signing out...' : 'Sign out'}
        </button>
      </div>
    </aside>
  )
}
