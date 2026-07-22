import { useEffect, useState } from 'react'
import type { ChangeEvent } from 'react'
import { supabase } from '@/lib/supabase'
import { formatPrice } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import type { Plato, Categoria } from '@/types'

export function MenuAdmin() {
  const [platos, setPlatos] = useState<Plato[]>([])
  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Plato | null>(null)
  const [form, setForm] = useState({
    nombre: '',
    descripcion: '',
    precio: '',
    categoria_id: '',
    disponible: true,
    imagen: '',
  })

  async function loadData() {
    const [platRes, catRes] = await Promise.all([
      supabase.from('platos').select('*').order('nombre'),
      supabase.from('categorias').select('*').order('orden'),
    ])
    if (platRes.data) setPlatos(platRes.data)
    if (catRes.data) setCategorias(catRes.data)
  }

  useEffect(() => { loadData() }, [])

  function resetForm() {
    setForm({ nombre: '', descripcion: '', precio: '', categoria_id: categorias[0]?.id || '', disponible: true, imagen: '' })
    setEditing(null)
    setShowForm(false)
  }

  function editPlato(p: Plato) {
    setForm({
      nombre: p.nombre,
      descripcion: p.descripcion || '',
      precio: String(p.precio),
      categoria_id: p.categoria_id,
      disponible: p.disponible,
      imagen: p.imagen || '',
    })
    setEditing(p)
    setShowForm(true)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const payload = {
      nombre: form.nombre,
      descripcion: form.descripcion || null,
      precio: Number(form.precio),
      categoria_id: form.categoria_id,
      disponible: form.disponible,
      imagen: form.imagen || null,
    }

    if (editing) {
      await supabase.from('platos').update(payload).eq('id', editing.id)
    } else {
      await supabase.from('platos').insert([payload])
    }
    resetForm()
    loadData()
  }

  async function toggleDisponible(plato: Plato) {
    await supabase
      .from('platos')
      .update({ disponible: !plato.disponible })
      .eq('id', plato.id)
    loadData()
  }

  async function deletePlato(id: string) {
    if (confirm('¿Eliminar este plato?')) {
      await supabase.from('platos').delete().eq('id', id)
      loadData()
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-olive-900">
            Menú
          </h1>
          <p className="text-sm text-olive-600">
            Administra los platillos del restaurante
          </p>
        </div>
        <Button onClick={() => { resetForm(); setShowForm(true) }}>
          + Nuevo Plato
        </Button>
      </div>

      {showForm && (
        <Card className="mt-6">
          <CardContent className="p-6">
            <h2 className="font-display text-lg font-semibold text-olive-800 mb-4">
              {editing ? 'Editar Plato' : 'Nuevo Plato'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Input label="Nombre" required value={form.nombre} onChange={(e: ChangeEvent<HTMLInputElement>) => setForm({ ...form, nombre: e.target.value })} />
                <Input label="Precio (MXN)" type="number" required step="0.01" value={form.precio} onChange={(e: ChangeEvent<HTMLInputElement>) => setForm({ ...form, precio: e.target.value })} />
              </div>
              <div className="space-y-1">
                <label className="block text-sm font-medium text-olive-800">Descripción</label>
                <textarea className="w-full rounded-lg border border-olive-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" rows={2} value={form.descripcion} onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setForm({ ...form, descripcion: e.target.value })} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="block text-sm font-medium text-olive-800">Categoría</label>
                  <select className="w-full rounded-lg border border-olive-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" value={form.categoria_id} onChange={(e: ChangeEvent<HTMLSelectElement>) => setForm({ ...form, categoria_id: e.target.value })}>
                    {categorias.map((c) => (<option key={c.id} value={c.id}>{c.nombre}</option>))}
                  </select>
                </div>
                <Input label="URL de imagen" value={form.imagen} onChange={(e: ChangeEvent<HTMLInputElement>) => setForm({ ...form, imagen: e.target.value })} />
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="disponible" checked={form.disponible} onChange={(e: ChangeEvent<HTMLInputElement>) => setForm({ ...form, disponible: e.target.checked })} className="rounded border-olive-300" />
                <label htmlFor="disponible" className="text-sm text-olive-700">Disponible</label>
              </div>
              <div className="flex gap-2">
                <Button type="submit">{editing ? 'Guardar' : 'Crear Plato'}</Button>
                <Button type="button" variant="ghost" onClick={resetForm}>Cancelar</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="mt-6 space-y-3">
        {platos.map((plato) => (
          <Card key={plato.id}>
            <CardContent className="flex items-center gap-4 p-4">
              {plato.imagen && (
                <img src={plato.imagen} alt="" className="h-16 w-16 rounded-lg object-cover" />
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-medium text-olive-900 truncate">{plato.nombre}</h3>
                  <Badge variant={plato.disponible ? 'success' : 'warning'}>
                    {plato.disponible ? 'Disponible' : 'Agotado'}
                  </Badge>
                </div>
                <p className="text-sm text-olive-500 truncate">{plato.descripcion}</p>
                <p className="text-sm font-semibold text-brand-600">{formatPrice(plato.precio)}</p>
              </div>
              <div className="flex gap-1">
                <Button size="sm" variant="outline" onClick={() => editPlato(plato)}>Editar</Button>
                <Button size="sm" variant="outline" onClick={() => toggleDisponible(plato)}>
                  {plato.disponible ? 'Agotar' : 'Disponible'}
                </Button>
                <Button size="sm" variant="danger" onClick={() => deletePlato(plato.id)}>Eliminar</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
