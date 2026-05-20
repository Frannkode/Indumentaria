import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { waMensajeGeneral } from '../../utils/whatsapp'

function WhatsAppIconSmall() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `relative text-sm uppercase tracking-wide transition-colors duration-200 hover:text-primary ${
    isActive ? 'text-primary' : 'text-white'
  } after:absolute after:bottom-0 after:left-1/2 after:h-px after:w-0 after:-translate-x-1/2 after:bg-primary after:transition-all after:duration-200 hover:after:w-full ${
    isActive ? 'after:w-full' : ''
  }`

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
          scrolled
            ? 'border-b border-primary/20 bg-[#0a0a0aee] shadow-[0_1px_0_rgba(201,168,76,0.15)] backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-3 md:h-16 md:px-4">
          <Link
            to="/"
            className="font-[family-name:var(--font-display)] text-2xl tracking-wider text-primary md:text-[28px]"
          >
            KODE
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            <NavLink to="/categorias" className={navLinkClass}>
              Categorías
            </NavLink>
            <NavLink to="/contacto" className={navLinkClass}>
              Contacto
            </NavLink>
          </nav>

          <a
            href={waMensajeGeneral()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-dark transition-all hover:scale-[1.02] hover:bg-primary-dark md:flex"
          >
            <WhatsAppIconSmall />
            Hacer pedido
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="p-2 text-white md:hidden"
            aria-label="Abrir menú"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          className="fixed inset-0 z-[60] bg-black/60 md:hidden"
          onClick={closeMenu}
          aria-hidden
        />
      )}

      <div
        className={`fixed top-0 right-0 z-[70] h-full w-[280px] transform bg-dark-2 transition-transform duration-300 ease-in-out md:hidden ${
          menuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-dark-3 p-4">
          <span className="font-[family-name:var(--font-display)] text-xl text-primary">KODE</span>
          <button type="button" onClick={closeMenu} aria-label="Cerrar menú">
            <X className="h-6 w-6 text-white" />
          </button>
        </div>
        <nav className="flex flex-col gap-1 p-4">
          <NavLink
            to="/categorias"
            onClick={closeMenu}
            className="rounded-md px-3 py-3 text-lg uppercase tracking-wide text-white hover:bg-dark-3"
          >
            Categorías
          </NavLink>
          <NavLink
            to="/contacto"
            onClick={closeMenu}
            className="rounded-md px-3 py-3 text-lg uppercase tracking-wide text-white hover:bg-dark-3"
          >
            Contacto
          </NavLink>
          <hr className="my-4 border-dark-3" />
          <a
            href={waMensajeGeneral()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className="flex items-center justify-center gap-2 rounded-md bg-primary py-3 font-semibold text-dark"
          >
            <WhatsAppIconSmall />
            Hacer pedido
          </a>
        </nav>
      </div>
    </>
  )
}
