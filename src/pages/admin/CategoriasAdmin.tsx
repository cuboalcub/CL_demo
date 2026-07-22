import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card, CardContent } from '@/components/ui/Card'
import type { Categoria } from '@/types'
import type { PostgrestResponse } from '@supabase/supabase-js'

export function CategoriasAdmin() {
  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [nombre, setNombre] = useState('')
  const [descripcion, setDescripcion] = useState('')

  useEffect(() => {
    supabase
      .from('categorias')
      .select('*')
      .order('orden')
      .then((res: PostgrestResponse<Categoria>) => { if (res.data) setCategorias(res.data) })
  }, [])

  async function addCategoria() {
    if (!nombre.trim()) return
    const orden = categorias.length + 1
    await supabase.from('categorias').insert([{ nombre, descripcion, orden }])
    setNombre('')
    setDescripcion('')
    const res = await supabase.from('categorias').select('*').order('orden')
    if (res.data) setCategorias(res.data)
  }

  async function deleteCategoria(id: string) {
    if (confirm('¿Eliminar esta categoría? Los platos asociados se quedarán sin categoría.')) {
      await supabase.from('categorias').delete().eq('id', id)
      setCategorias((prev) => prev.filter((c) => c.id !== id))
    }
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-olive-900">
        Categorías
      </h1>
      <p className="mt-1 text-sm text-olive-600">
        Administra las categorías del menú
      </p>

      <Card className="mt-6">
        <CardContent className="p-6">
          <h2 className="font-display text-lg font-semibold text-olive-800 mb-4">
            Nueva Categoría
          </h2>
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <Input label="Nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} />
            </div>
            <div className="flex-1">
              <Input label="Descripción" value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />
            </div>
            <Button onClick={addCategoria}>Agregar</Button>
          </div>
        </CardContent>
      </Card>

      <div className="mt-6 space-y-2">
        {categorias.map((cat) => (
          <Card key={cat.id}>
            <CardContent className="flex items-center justify-between p-4">
              <div>
                <h3 className="font-medium text-olive-900">{cat.nombre}</h3>
                {cat.descripcion && (
                  <p className="text-sm text-olive-500">{cat.descripcion}</p>
                )}
              </div>
              <Button size="sm" variant="danger" onClick={() => deleteCategoria(cat.id)}>
                Eliminar
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
