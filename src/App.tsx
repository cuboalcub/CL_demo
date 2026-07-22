import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { PublicLayout } from '@/pages/Layout'
import { AdminLayout } from '@/pages/admin/Layout'
import { Home } from '@/pages/Home'
import { Menu } from '@/pages/Menu'
import { Reservas } from '@/pages/Reservas'
import { AdminLogin } from '@/pages/admin/Login'
import { AdminDashboard } from '@/pages/admin/Dashboard'
import { MenuAdmin } from '@/pages/admin/MenuAdmin'
import { CategoriasAdmin } from '@/pages/admin/CategoriasAdmin'
import { ReservasAdmin } from '@/pages/admin/ReservasAdmin'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/reservas" element={<Reservas />} />
        </Route>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="menu" element={<MenuAdmin />} />
          <Route path="categorias" element={<CategoriasAdmin />} />
          <Route path="reservas" element={<ReservasAdmin />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
