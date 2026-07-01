import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'

export default function AppLayout({ onLogout, user }) {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar onLogout={onLogout} user={user} />
      <main className="min-w-0 flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  )
}
