import { useState, type FormEvent } from 'react'
import { AtSign } from 'lucide-react'
import { categorias } from '../data/categorias'
import { waMensajeContacto, waMensajeGeneral, WHATSAPP_DISPLAY } from '../utils/whatsapp'
import { usePageMeta } from '../hooks/usePageMeta'
import Breadcrumb from '../components/ui/Breadcrumb'

export default function ContactoPage() {
  usePageMeta('Contacto', 'Contactanos por WhatsApp. Mayoristas de ropa en Santa Fe.')

  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [cats, setCats] = useState<string[]>([])
  const [mensaje, setMensaje] = useState('')

  const toggleCat = (nombre: string) => {
    setCats((prev) =>
      prev.includes(nombre) ? prev.filter((c) => c !== nombre) : [...prev, nombre],
    )
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    window.open(
      waMensajeContacto({ nombre, email, whatsapp, categorias: cats, mensaje }),
      '_blank',
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-3 py-8 md:px-4 md:py-12">
      <Breadcrumb items={[{ label: 'Inicio', to: '/' }, { label: 'Contacto' }]} />
      <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl text-white md:text-5xl">
        CONTACTO
      </h1>
      <div className="mt-2 h-0.5 w-16 bg-primary" />

      <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-8">
          <div>
            <h2 className="mb-2 text-sm font-semibold text-primary">WhatsApp</h2>
            <p className="text-white">{WHATSAPP_DISPLAY}</p>
            <a
              href={waMensajeGeneral()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block rounded-md bg-[#25D366] px-4 py-2 text-sm font-semibold text-white"
            >
              Abrir WhatsApp
            </a>
          </div>

          <div>
            <h2 className="mb-2 flex items-center gap-2 text-sm font-semibold text-primary">
              <AtSign className="h-4 w-4" /> Instagram
            </h2>
            <a
              href="https://instagram.com/kode.mayoristas"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-light hover:text-white"
            >
              @kode.mayoristas
            </a>
          </div>

          <div>
            <h2 className="mb-2 text-sm font-semibold text-primary">TikTok</h2>
            <a
              href="https://tiktok.com/@kode.mayoristas"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-light hover:text-white"
            >
              @kode.mayoristas
            </a>
          </div>

          <div>
            <h2 className="mb-2 text-sm font-semibold text-primary">Horarios de atención</h2>
            <p className="text-sm text-muted-light">
              Lunes a Viernes: 9 a 18hs
              <br />
              Sábados: 9 a 13hs
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-sm font-semibold text-primary">Ubicación</h2>
            <p className="text-sm text-muted-light">
              Reconquista, Santa Fe
              <br />
              Envíos a todo el país
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="nombre" className="mb-1 block text-xs text-muted-light">
              Nombre completo
            </label>
            <input
              id="nombre"
              required
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="w-full rounded-md border border-dark-3 bg-dark-2 px-4 py-3 text-sm text-white outline-none focus:border-primary"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-1 block text-xs text-muted-light">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-md border border-dark-3 bg-dark-2 px-4 py-3 text-sm text-white outline-none focus:border-primary"
            />
          </div>
          <div>
            <label htmlFor="wa" className="mb-1 block text-xs text-muted-light">
              WhatsApp
            </label>
            <input
              id="wa"
              required
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              className="w-full rounded-md border border-dark-3 bg-dark-2 px-4 py-3 text-sm text-white outline-none focus:border-primary"
            />
          </div>
          <fieldset>
            <legend className="mb-2 text-xs text-muted-light">Categorías de interés</legend>
            <div className="flex flex-wrap gap-2">
              {categorias.map((c) => (
                <label
                  key={c.id}
                  className={`cursor-pointer rounded-md border px-3 py-1.5 text-xs transition-colors ${
                    cats.includes(c.nombre)
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-dark-3 text-muted-light'
                  }`}
                >
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={cats.includes(c.nombre)}
                    onChange={() => toggleCat(c.nombre)}
                  />
                  {c.nombre}
                </label>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor="mensaje" className="mb-1 block text-xs text-muted-light">
              Mensaje
            </label>
            <textarea
              id="mensaje"
              required
              rows={4}
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              className="w-full resize-none rounded-md border border-dark-3 bg-dark-2 px-4 py-3 text-sm text-white outline-none focus:border-primary"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-md bg-primary py-3 text-sm font-semibold text-dark transition-transform hover:scale-[1.02]"
          >
            Enviar consulta
          </button>
        </form>
      </div>
    </div>
  )
}
