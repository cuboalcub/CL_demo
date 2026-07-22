import { useEffect, useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import type { User } from '@supabase/supabase-js'

const sidebarLinks = [
  { to: '/admin', label: 'Dashboard', end: true },
  { to: '/admin/menu', label: 'Menú' },
  { to: '/admin/categorias', label: 'Categorías' },
  { to: '/admin/reservas', label: 'Reservas' },
]

export function AdminLayout() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) navigate('/admin/login')
      else setUser(data.user)
      setLoading(false)
    })
  }, [navigate])

  async function handleLogout() {
    await supabase.auth.signOut()
    navigate('/admin/login')
  }

  if (loading) return <div className="flex min-h-screen items-center justify-center text-olive-600">Cargando...</div>
  if (!user) return null

  return (
    <div className="flex min-h-screen bg-olive-50">
      <aside className="w-56 shrink-0 border-r border-olive-200 bg-white p-4 flex flex-col">
        <NavLink to="/admin" end className="font-display text-lg font-bold text-brand-700">
          La Mesa
        </NavLink>
        <p className="text-xs text-olive-500">Panel Admin</p>
        <nav className="mt-6 space-y-1 flex-1">
          {sidebarLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2 text-sm transition-colors ${
                  isActive
                    ? 'bg-brand-100 text-brand-700 font-medium'
                    : 'text-olive-700 hover:bg-olive-50 hover:text-brand-700'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-olive-200 pt-4">
          <p className="text-xs text-olive-500 truncate">{user.email}</p>
          <button
            onClick={handleLogout}
            className="mt-2 text-xs font-medium text-red-600 hover:text-red-700"
          >
            Cerrar sesión
          </button>
        </div>
      </aside>
      <main className="flex-1 p-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  )
}
