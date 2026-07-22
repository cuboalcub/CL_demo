import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { formatDate } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Card, CardContent } from '@/components/ui/Card'
import type { Reserva } from '@/types'
import type { PostgrestResponse } from '@supabase/supabase-js'

const mapaEstado: Record<Reserva['estado'], { label: string; variant: 'warning' | 'success' | 'danger' }> = {
  pendiente: { label: 'Pendiente', variant: 'warning' },
  confirmada: { label: 'Confirmada', variant: 'success' },
  cancelada: { label: 'Cancelada', variant: 'danger' },
}

export function ReservasAdmin() {
  const [reservas, setReservas] = useState<Reserva[]>([])

  useEffect(() => {
    supabase
      .from('reservas')
      .select('*')
      .order('fecha', { ascending: false })
      .then((res: PostgrestResponse<Reserva>) => { if (res.data) setReservas(res.data) })
  }, [])

  async function cambiarEstado(id: string, estado: Reserva['estado']) {
    await supabase.from('reservas').update({ estado }).eq('id', id)
    setReservas((prev) =>
      prev.map((r) => (r.id === id ? { ...r, estado } : r))
    )
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-olive-900">
        Reservas
      </h1>
      <p className="mt-1 text-sm text-olive-600">
        Gestiona las reservaciones de los clientes
      </p>

      <div className="mt-6 space-y-3">
        {reservas.map((reserva) => (
          <Card key={reserva.id}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium text-olive-900">
                      {reserva.nombre}
                    </h3>
                    <Badge variant={mapaEstado[reserva.estado].variant}>
                      {mapaEstado[reserva.estado].label}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm text-olive-600">
                    {formatDate(reserva.fecha)} a las {reserva.hora} &middot;{' '}
                    {reserva.comensales}{' '}
                    {reserva.comensales === 1 ? 'persona' : 'personas'}
                  </p>
                  <p className="text-sm text-olive-500">
                    {reserva.email} &middot; {reserva.telefono}
                  </p>
                  {reserva.notas && (
                    <p className="mt-1 text-sm text-olive-500 italic">
                      &ldquo;{reserva.notas}&rdquo;
                    </p>
                  )}
                </div>
                <div className="flex gap-1">
                  {reserva.estado === 'pendiente' && (
                    <>
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => cambiarEstado(reserva.id, 'confirmada')}
                      >
                        Confirmar
                      </Button>
                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() => cambiarEstado(reserva.id, 'cancelada')}
                      >
                        Cancelar
                      </Button>
                    </>
                  )}
                  {reserva.estado === 'confirmada' && (
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => cambiarEstado(reserva.id, 'cancelada')}
                    >
                      Cancelar
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        {reservas.length === 0 && (
          <p className="py-8 text-center text-sm text-olive-500">
            No hay reservas aún
          </p>
        )}
      </div>
    </div>
  )
}
