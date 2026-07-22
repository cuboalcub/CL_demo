import { Link, useLocation } from 'react-router-dom'

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/menu', label: 'Menu' },
  { to: '/reservas', label: 'Reservas' },
]

export function Navbar() {
  const { pathname } = useLocation()

  return (
    <nav className="sticky top-0 z-50 bg-white/70 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-5">
        <Link
          to="/"
          className="font-serif text-lg font-normal tracking-tight text-soft-text"
        >
          La Mesa
        </Link>
        <div className="flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-normal tracking-tight transition-colors ${
                pathname === link.to
                  ? 'text-soft-text'
                  : 'text-soft-muted hover:text-soft-text'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}
