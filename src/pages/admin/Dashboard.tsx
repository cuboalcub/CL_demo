import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export function AdminDashboard() {
  const [stats, setStats] = useState({ platos: 0, categorias: 0, reservas: 0 })

  useEffect(() => {
    async function loadStats() {
      const [platRes, catRes, resRes] = await Promise.all([
        supabase.from('platos').select('*', { count: 'exact', head: true }),
        supabase.from('categorias').select('*', { count: 'exact', head: true }),
        supabase.from('reservas').select('*', { count: 'exact', head: true }),
      ])
      setStats({
        platos: platRes.count ?? 0,
        categorias: catRes.count ?? 0,
        reservas: resRes.count ?? 0,
      })
    }
    loadStats()
  }, [])

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-olive-900">
        Dashboard
      </h1>
      <p className="mt-1 text-sm text-olive-600">
        Resumen del restaurante
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[
          { label: 'Platos', value: stats.platos, color: 'border-brand-500' },
          { label: 'Categorías', value: stats.categorias, color: 'border-olive-500' },
          { label: 'Reservas', value: stats.reservas, color: 'border-blue-500' },
        ].map((item) => (
          <div
            key={item.label}
            className={`rounded-xl border-l-4 bg-white p-6 shadow-sm ${item.color}`}
          >
            <p className="text-sm text-olive-600">{item.label}</p>
            <p className="mt-1 font-display text-3xl font-bold text-olive-900">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
