import { useState } from 'react'
import type { ChangeEvent } from 'react'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'

interface FormData {
  nombre: string
  email: string
  telefono: string
  fecha: string
  hora: string
  comensales: number
  notas: string
}

export function Reservas() {
  const [form, setForm] = useState<FormData>({
    nombre: '',
    email: '',
    telefono: '',
    fecha: '',
    hora: '',
    comensales: 2,
    notas: '',
  })
  const [enviando, setEnviando] = useState(false)
  const [exito, setExito] = useState(false)

  function updateField(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setEnviando(true)

    const { error } = await supabase.from('reservas').insert([
      { ...form, estado: 'pendiente' },
    ])

    setEnviando(false)

    if (error) {
      alert('Error al crear la reserva. Intenta de nuevo.')
      return
    }

    setExito(true)
  }

  if (exito) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <div className="rounded-full bg-green-100 p-4 mx-auto w-16 h-16 flex items-center justify-center mb-4">
          <span className="text-2xl">✓</span>
        </div>
        <h2 className="font-display text-2xl font-bold text-olive-900">
          ¡Reserva Confirmada!
        </h2>
        <p className="mt-2 text-olive-600">
          Te enviaremos un correo con los detalles de tu reservación.
        </p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-12">
      <div className="text-center">
        <h1 className="font-display text-4xl font-bold text-olive-900">
          Reserva tu Mesa
        </h1>
        <p className="mt-2 text-olive-600">
          Completa el formulario y confirma tu visita
        </p>
      </div>

      <Card className="mt-8">
        <CardHeader>
          <h2 className="font-display text-xl font-semibold text-olive-800">
            Datos de la reservación
          </h2>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Nombre"
              name="nombre"
              required
              value={form.nombre}
              onChange={updateField}
            />
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={updateField}
              />
              <Input
                label="Teléfono"
                name="telefono"
                type="tel"
                required
                value={form.telefono}
                onChange={updateField}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Fecha"
                name="fecha"
                type="date"
                required
                value={form.fecha}
                onChange={updateField}
              />
              <Input
                label="Hora"
                name="hora"
                type="time"
                required
                value={form.hora}
                onChange={updateField}
              />
            </div>
            <Input
              label="Comensales"
              name="comensales"
              type="number"
              min={1}
              max={20}
              value={form.comensales}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setForm({ ...form, comensales: Number(e.target.value) })
              }
            />
            <div className="space-y-1">
              <label className="block text-sm font-medium text-olive-800">
                Notas (opcional)
              </label>
              <textarea
                name="notas"
                className="w-full rounded-lg border border-olive-200 px-3 py-2 text-sm text-olive-900 placeholder:text-olive-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                rows={3}
                value={form.notas}
                onChange={updateField}
                placeholder="Alergias, ocasión especial, etc."
              />
            </div>
            <Button type="submit" disabled={enviando} className="w-full">
              {enviando ? 'Enviando...' : 'Confirmar Reservación'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
