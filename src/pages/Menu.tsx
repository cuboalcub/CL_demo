import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { formatPrice } from '@/lib/utils'
import type { Categoria, Plato } from '@/types'
import { Card, CardContent } from '@/components/ui/Card'

export function Menu() {
  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [platos, setPlatos] = useState<Plato[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      const [catRes, platRes] = await Promise.all([
        supabase.from('categorias').select('*').order('orden'),
        supabase.from('platos').select('*').eq('disponible', true),
      ])
      if (catRes.data) setCategorias(catRes.data)
      if (platRes.data) setPlatos(platRes.data)
      setLoading(false)
    }
    loadData()
  }, [])

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-olive-600">Cargando menú...</p>
      </div>
    )
  }

  const platosPorCategoria = categorias.map((cat) => ({
    categoria: cat,
    platos: platos.filter((p) => p.categoria_id === cat.id),
  }))

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="text-center">
        <h1 className="font-display text-4xl font-bold text-olive-900">
          Nuestro Menú
        </h1>
        <p className="mt-2 text-olive-600">
          Platillos preparados con los ingredientes más frescos
        </p>
      </div>

      <div className="mt-12 space-y-12">
        {platosPorCategoria.map(({ categoria, platos: platosCat }) => (
          <section key={categoria.id}>
            <div className="mb-6">
              <h2 className="font-display text-2xl font-bold text-brand-700">
                {categoria.nombre}
              </h2>
              {categoria.descripcion && (
                <p className="mt-1 text-sm text-olive-600">
                  {categoria.descripcion}
                </p>
              )}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {platosCat.map((plato) => (
                <Card key={plato.id}>
                  <CardContent className="p-4">
                    {plato.imagen && (
                      <img
                        src={plato.imagen}
                        alt={plato.nombre}
                        className="mb-3 h-40 w-full rounded-lg object-cover"
                      />
                    )}
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-semibold text-olive-900">
                          {plato.nombre}
                        </h3>
                        {plato.descripcion && (
                          <p className="mt-0.5 text-sm text-olive-600">
                            {plato.descripcion}
                          </p>
                        )}
                      </div>
                      <span className="shrink-0 font-display text-lg font-bold text-brand-600">
                        {formatPrice(plato.precio)}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
