import { useEffect, useState } from 'react'
import TopBar from './TopBar'

const menuItems = [
  { label: 'Inicio', href: '#inicio' },
  {
    label: 'Terapias',
    href: '#terapias',
    children: [
      { label: 'Terapia Individual', href: '#' },
      { label: 'Terapia de Pareja y Sexualidad', href: '#' },
      { label: 'Terapia de Familia', href: '#' },
      { label: 'Terapia Grupal', href: '#' },
      { label: 'Reiki', href: '#' },
      { label: 'Terapia Online', href: '#' },
      { label: 'Supervisión de Casos Clínicos', href: '#' },
    ],
  },
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Talleres', href: '#' },
  { label: 'Blog', href: '#' },
  { label: 'Radio', href: '#' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  // Bloquear scroll del body cuando el menú móvil está abierto
  useEffect(() => {
    if (mobileOpen) {
      const prev = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = prev
      }
    }
  }, [mobileOpen])

  return (
    <header className="bg-white text-slate-900 fixed inset-x-0 top-0 z-50 lg:static">
      <TopBar />
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-center justify-between py-4">
          <a href="#inicio" className="inline-flex items-center gap-3">
            <div className="h-12 w-12 rounded-md bg-slate-200 ring-1 ring-slate-300" />
            <span className="text-xl font-normal font-['Marcellus'] tracking-wide">Verónica Lucero</span>
          </a>
          <nav className="hidden lg:flex items-center gap-6 text-[15px]">
            {menuItems.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="relative group"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <a href={item.href} className="elementor-item text-slate-800 hover:text-slate-950">
                    {item.label}
                  </a>
                  <div
                    className={`absolute left-0 top-full mt-2 min-w-[260px] rounded-md border border-slate-200 bg-white shadow-sm ${
                      openDropdown === item.label ? 'block' : 'hidden group-hover:block'
                    }`}
                  >
                    <ul className="py-2">
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <a
                            href={child.href}
                            className="block px-4 py-2 text-[14px] text-slate-700 hover:bg-slate-50"
                          >
                            {child.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <a key={item.label} href={item.href} className="elementor-item text-slate-800 hover:text-slate-950">
                  {item.label}
                </a>
              )
            )}
          </nav>
          <div className="flex items-center gap-3">
            <a
              href="#contacto"
              className="hidden md:inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium text-white hover:opacity-90 transition btn-primary"
            >
              AGENDAR CITA
            </a>
            <button
              aria-label="Abrir menú"
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-md border border-slate-300"
              onClick={() => setMobileOpen((v) => !v)}
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
        {mobileOpen && (
          <div className="lg:hidden fixed inset-0 z-40 bg-white">
            <div className="flex items-center justify-between px-4 py-4 border-b border-slate-200">
              <span className="text-lg font-['Marcellus']">Menú</span>
              <button
                aria-label="Cerrar menú"
                className="h-10 w-10 inline-flex items-center justify-center rounded-md border border-slate-300"
                onClick={() => setMobileOpen(false)}
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5">
                  <path d="M6 6l12 12M18 6l-12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <ul className="flex flex-col px-2 py-4">
              {menuItems.map((item) =>
                item.children ? (
                  <li key={item.label} className="px-2">
                    <details>
                      <summary className="cursor-pointer px-2 py-2 text-slate-800">{item.label}</summary>
                      <ul className="ml-2 border-l border-slate-200">
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <a href={child.href} className="block px-3 py-2 text-[14px] text-slate-700" onClick={() => setMobileOpen(false)}>
                              {child.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </details>
                  </li>
                ) : (
                  <li key={item.label}>
                    <a href={item.href} className="block px-4 py-2 text-slate-800" onClick={() => setMobileOpen(false)}>
                      {item.label}
                    </a>
                  </li>
                )
              )}
              <li className="px-4 py-2">
                <a
                  href="#contacto"
                  className="inline-flex w-full items-center justify-center rounded-md px-4 py-2 text-sm font-medium text-white btn-primary"
                  onClick={() => setMobileOpen(false)}
                >
                  AGENDAR CITA
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  )
}


