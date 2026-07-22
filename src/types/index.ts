export interface Categoria {
  id: string
  nombre: string
  descripcion: string | null
  orden: number
  created_at: string
}

export interface Plato {
  id: string
  categoria_id: string
  nombre: string
  descripcion: string | null
  precio: number
  imagen: string | null
  disponible: boolean
  created_at: string
  categorias?: Categoria
}

export interface Reserva {
  id: string
  nombre: string
  email: string
  telefono: string
  fecha: string
  hora: string
  comensales: number
  notas: string | null
  estado: "pendiente" | "confirmada" | "cancelada"
  created_at: string
}

export interface Perfil {
  id: string
  email: string
  rol: "admin"
  created_at: string
}
