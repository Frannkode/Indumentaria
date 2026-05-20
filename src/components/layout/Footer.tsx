import { Link } from 'react-router-dom'
import { AtSign } from 'lucide-react'
import { waMensajeGeneral, WHATSAPP_DISPLAY } from '../../utils/whatsapp'
import { categorias } from '../../data/categorias'

export default function Footer() {
  return (
    <footer className="border-t border-dark-3 bg-dark-2">
      <div className="mx-auto max-w-7xl px-3 py-12 md:px-4 md:py-16">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <Link
              to="/"
              className="font-[family-name:var(--font-display)] text-3xl text-primary"
            >
              KODE
            </Link>
            <p className="mt-3 text-sm text-muted-light">
              Moda al por mayor. Pedidos mínimos desde 6 unidades. Envíos a todo el país.
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
              Categorías
            </h4>
            <ul className="space-y-2">
              {categorias.map((c) => (
                <li key={c.id}>
                  <Link
                    to={`/categoria/${c.slug}`}
                    className="text-sm text-muted-light transition-colors hover:text-white"
                  >
                    {c.nombre}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
              Contacto
            </h4>
            <ul className="space-y-2 text-sm text-muted-light">
              <li>
                <a href={waMensajeGeneral()} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/kode.mayoristas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white"
                >
                  <AtSign className="h-4 w-4" /> @kode.mayoristas
                </a>
              </li>
              <li>Reconquista, Santa Fe</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
              Horarios
            </h4>
            <p className="text-sm text-muted-light">
              Lun a Vie: 9 a 18hs
              <br />
              Sábados: 9 a 13hs
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-dark-3 pt-6 text-center text-xs text-muted">
          © {new Date().getFullYear()} KODE Mayoristas. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  )
}
