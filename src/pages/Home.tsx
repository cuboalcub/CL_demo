import { Link } from 'react-router-dom'
import { MapPin, Clock, Phone } from '@phosphor-icons/react'
import { useInView } from '@/lib/useInView'

const especialidades = [
  {
    nombre: 'Mole Poblano',
    desc: 'Chocolate, especias y chiles en una salsa de coccion lenta',
    precio: 280,
    img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80',
    tag: 'Clasico',
    tagColor: 'bg-pale-yellow text-pale-yellow-text' as const,
  },
  {
    nombre: 'Tacos al Pastor',
    desc: 'Cerdo marinado con achiote, pina asada y cilantro fresco',
    precio: 160,
    img: 'https://images.unsplash.com/photo-1565299624946-b28f40a180ae?w=800&q=80',
    tag: 'Popular',
    tagColor: 'bg-pale-red text-pale-red-text' as const,
  },
  {
    nombre: 'Chiles en Nogada',
    desc: 'Chiles poblanos rellenos con capeado de nuez y granada',
    precio: 320,
    img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80',
    tag: 'De temporada',
    tagColor: 'bg-pale-green text-pale-green-text' as const,
  },
]

const ubicaciones = [
  {
    nombre: 'Plaza Central',
    direccion: 'Calle Principal 123',
    colonia: 'Centro',
    telefono: '+52 555 123 4567',
    horario: 'Lun–Sab 1pm–11pm  /  Dom 2pm–10pm',
    tag: 'Centro',
    tagColor: 'bg-pale-blue text-pale-blue-text' as const,
  },
  {
    nombre: 'Colonia Roma',
    direccion: 'Av. Insurgentes 456',
    colonia: 'Roma Norte',
    telefono: '+52 555 987 6543',
    horario: 'Lun–Sab 1pm–11pm  /  Dom 2pm–10pm',
    tag: 'Roma',
    tagColor: 'bg-pale-yellow text-pale-yellow-text' as const,
  },
]

function ScrollSection({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        inView ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  )
}

function formatPrecio(n: number) {
  return '$' + n.toString()
}

export function Home() {
  return (
    <>
      {/* ambient blob layer */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-48 -right-48 h-[700px] w-[700px] animate-ambient-drift rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.08),transparent_70%)] opacity-[0.04]" />
        <div className="absolute -bottom-48 -left-48 h-[600px] w-[600px] animate-ambient-drift-reverse rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.06),transparent_70%)] opacity-[0.03]" />
      </div>

      {/* hero */}
      <section className="relative z-10 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80"
            alt=""
            className="h-full w-full object-cover opacity-[0.06]"
          />
        </div>
        <div className="relative mx-auto max-w-5xl px-4 py-32">
          <h1 className="font-serif text-6xl font-normal leading-[1.1] -tracking-[0.03em] text-soft-text md:text-8xl">
            La Mesa
          </h1>
          <p className="mt-5 max-w-xl text-lg font-sans font-light leading-relaxed text-soft-muted">
            Cocina tradicional mexicana. Recetas de familia,
            ingredientes frescos y un trato que se siente como en casa.
          </p>
          <div className="mt-10">
            <Link
              to="/reservas"
              className="inline-block rounded bg-soft-text px-8 py-3 text-sm font-sans font-normal text-white transition-colors hover:bg-[#333333] active:scale-[0.98]"
            >
              Reservar mesa
            </Link>
          </div>
        </div>
      </section>

      {/* especialidades */}
      <section className="relative z-10 mx-auto max-w-5xl px-4 py-32">
        <ScrollSection>
          <p className="text-xs font-sans font-normal tracking-[0.05em] uppercase text-soft-muted">
            Especialidades
          </p>
        </ScrollSection>

        <div className="mt-10 grid gap-6 md:grid-cols-2 md:grid-rows-2">
          {especialidades.map((item, i) => {
            const isTall = i === 0
            return (
              <ScrollSection
                key={item.nombre}
                className={`border border-soft-border bg-soft-surface rounded-lg p-6 transition-shadow duration-200 hover:shadow-[0_2px_8px_rgba(0,0,0,0.04)] ${
                  isTall ? 'md:row-span-2' : ''
                }`}
              >
                <div
                  className={`overflow-hidden rounded-sm ${
                    isTall ? 'aspect-[4/3]' : 'aspect-[4/2]'
                  }`}
                >
                  <img
                    src={item.img}
                    alt={item.nombre}
                    className="h-full w-full object-cover brightness-[0.92] saturate-[0.7]"
                    loading="lazy"
                  />
                </div>
                <div className="mt-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif text-xl font-normal tracking-tight text-soft-text">
                      {item.nombre}
                    </h3>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-sans font-normal uppercase tracking-[0.05em] ${item.tagColor}`}
                    >
                      {item.tag}
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-sans font-light leading-relaxed text-soft-muted">
                    {item.desc}
                  </p>
                  <p className="mt-3 font-sans text-base font-normal text-soft-text">
                    {formatPrecio(item.precio)}
                  </p>
                </div>
              </ScrollSection>
            )
          })}
        </div>
      </section>

      {/* ubicaciones */}
      <section className="relative z-10 border-t border-soft-border bg-soft-bg">
        <div className="mx-auto max-w-5xl px-4 py-32">
          <ScrollSection>
            <p className="text-xs font-sans font-normal tracking-[0.05em] uppercase text-soft-muted">
              Ubicaciones
            </p>
          </ScrollSection>

          <div className="mt-10 grid gap-6 lg:grid-cols-5">
            {/* location cards — 2 columns */}
            <div className="space-y-6 lg:col-span-2">
              {ubicaciones.map((loc) => (
                <ScrollSection
                  key={loc.nombre}
                  className="border border-soft-border bg-soft-surface rounded-lg p-6 transition-shadow duration-200 hover:shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
                >
                  <div className="flex items-center gap-3">
                    <h3 className="font-serif text-lg font-normal tracking-tight text-soft-text">
                      {loc.nombre}
                    </h3>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-sans font-normal uppercase tracking-[0.05em] ${loc.tagColor}`}
                    >
                      {loc.tag}
                    </span>
                  </div>
                  <div className="mt-4 space-y-2.5">
                    <div className="flex items-start gap-2.5">
                      <MapPin
                        size={14}
                        weight="bold"
                        className="mt-0.5 shrink-0 text-soft-muted"
                      />
                      <div>
                        <p className="text-sm font-sans font-light text-soft-text">
                          {loc.direccion}
                        </p>
                        <p className="text-sm font-sans font-light text-soft-muted">
                          {loc.colonia}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone
                        size={14}
                        weight="bold"
                        className="shrink-0 text-soft-muted"
                      />
                      <p className="text-sm font-sans font-light text-soft-text">
                        {loc.telefono}
                      </p>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Clock
                        size={14}
                        weight="bold"
                        className="shrink-0 text-soft-muted"
                      />
                      <p className="text-sm font-sans font-light text-soft-muted">
                        {loc.horario}
                      </p>
                    </div>
                  </div>
                </ScrollSection>
              ))}
            </div>

            {/* map — 3 columns */}
            <ScrollSection className="lg:col-span-3">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-soft-border">
                <div className="h-full w-full [&_iframe]:pointer-events-none">
                  <iframe
                    src="https://www.openstreetmap.org/export/embed.html?bbox=-99.18,19.40,-99.12,19.44&amp;layer=mapnik"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: 'saturate(0.6) hue-rotate(5deg)' }}
                    title="Mapa de ubicaciones"
                    loading="lazy"
                    tabIndex={-1}
                  />
                </div>
              </div>
            </ScrollSection>
          </div>
        </div>
      </section>

      {/* cta */}
      <section className="relative z-10 border-t border-soft-border">
        <div className="mx-auto max-w-5xl px-4 py-32 text-center">
          <ScrollSection>
            <p className="text-xs font-sans font-normal tracking-[0.05em] uppercase text-soft-muted">
              Listo para venir?
            </p>
            <Link
              to="/reservas"
              className="mt-6 inline-block rounded bg-soft-text px-10 py-3 text-sm font-sans font-normal text-white transition-colors hover:bg-[#333333] active:scale-[0.98]"
            >
              Reservar mesa
            </Link>
          </ScrollSection>
        </div>
      </section>
    </>
  )
}
