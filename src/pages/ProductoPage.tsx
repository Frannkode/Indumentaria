import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Package, Truck } from 'lucide-react'
import { getProductoById, getProductosByCategoria } from '../data/productos'
import { getCategoriaBySlug } from '../data/categorias'
import { formatPrecio } from '../utils/format'
import { waMensajeProducto, waMensajeCatalogo } from '../utils/whatsapp'
import { usePageMeta } from '../hooks/usePageMeta'
import Breadcrumb from '../components/ui/Breadcrumb'
import ImageGallery from '../components/ui/ImageGallery'
import ProductCard from '../components/ui/ProductCard'

export default function ProductoPage() {
  const { id = '' } = useParams()
  const producto = getProductoById(id)
  const [talleSel, setTalleSel] = useState<string | undefined>()
  const [colorSel, setColorSel] = useState<string | undefined>()

  usePageMeta(
    producto?.nombre ?? 'Producto',
    producto?.descripcion,
  )

  if (!producto) {
    return (
      <div className="mx-auto max-w-7xl px-3 py-20 text-center">
        <p className="text-muted-light">Producto no encontrado</p>
        <Link to="/categorias" className="mt-4 inline-block text-primary">
          Ver catálogo
        </Link>
      </div>
    )
  }

  const categoria = getCategoriaBySlug(producto.categoria)
  const talle = talleSel ?? producto.talles[0]
  const color = colorSel ?? producto.colores[0]?.nombre
  const totalMin = producto.precio * producto.minUnidades

  const relacionados = getProductosByCategoria(producto.categoria)
    .filter((p) => p.id !== producto.id)
    .slice(0, 4)

  return (
    <div className="mx-auto max-w-7xl px-3 py-6 md:px-4 md:py-10">
      <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
        <div className="lg:col-span-3">
          <ImageGallery imagenes={producto.imagenes} nombre={producto.nombre} />
        </div>

        <div className="lg:col-span-2">
          <Breadcrumb
            items={[
              { label: 'Inicio', to: '/' },
              {
                label: categoria?.nombre ?? producto.categoria,
                to: `/categoria/${producto.categoria}`,
              },
              { label: producto.nombre },
            ]}
          />

          <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl text-white md:text-4xl">
            {producto.nombre.toUpperCase()}
          </h1>
          {producto.codigo && (
            <p className="mt-1 font-mono text-xs text-muted">Código: {producto.codigo}</p>
          )}

          <div className="mt-4">
            <p className="font-[family-name:var(--font-display)] text-3xl text-primary">
              {formatPrecio(producto.precio)}{' '}
              <span className="text-sm font-[family-name:var(--font-body)] font-normal text-muted-light">
                por unidad (mayorista)
              </span>
            </p>
            {producto.precioAnterior && (
              <p className="text-sm text-muted line-through">
                {formatPrecio(producto.precioAnterior)}
              </p>
            )}
            <p className="mt-1 text-sm text-muted-light">
              Comprando mínimo {producto.minUnidades} unidades →{' '}
              <span className="text-white">{formatPrecio(totalMin)}</span>
            </p>
          </div>

          <hr className="my-6 border-dark-3" />

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-light">
              Talles disponibles
            </p>
            <div className="flex flex-wrap gap-2">
              {producto.talles.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTalleSel(t)}
                  className={`rounded-sm border px-3 py-1.5 text-sm transition-colors ${
                    t === talle
                      ? 'border-primary bg-primary text-dark'
                      : 'border-dark-3 text-white hover:border-primary/40'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-light">
              Colores
            </p>
            <div className="flex flex-wrap gap-3">
              {producto.colores.map((c) => (
                <button
                  key={c.nombre}
                  type="button"
                  onClick={() => setColorSel(c.nombre)}
                  className="flex items-center gap-2"
                  title={c.nombre}
                >
                  <span
                    className={`h-8 w-8 rounded-full border-2 transition-colors ${
                      c.nombre === color ? 'border-primary' : 'border-white/20'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                  <span className="text-xs text-muted-light">{c.nombre}</span>
                </button>
              ))}
            </div>
          </div>

          <hr className="my-6 border-dark-3" />

          <ul className="space-y-2 text-sm text-muted-light">
            <li className="flex items-center gap-2">
              <Package className="h-4 w-4 text-primary" />
              Mínimo: {producto.minUnidades} unidades por color/talle
            </li>
            <li className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-primary" />
              Envíos a todo el país
            </li>
          </ul>

          <div className="mt-6 space-y-3">
            <a
              href={waMensajeProducto(producto.nombre, producto.codigo, talle, color)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center rounded-md bg-[#25D366] py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
            >
              Consultar por WhatsApp
            </a>
            <a
              href={waMensajeCatalogo(categoria?.nombre ?? producto.categoria)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center rounded-md border border-primary py-3 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
            >
              Pedir catálogo completo
            </a>
          </div>

          <hr className="my-6 border-dark-3" />

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-light">
              Descripción
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-light">
              {producto.descripcion}
            </p>
          </div>

          <div className="mt-6">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-light">
              Características
            </h2>
            <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-muted-light">
              <li>Material premium seleccionado</li>
              <li>Costuras reforzadas</li>
              <li>Ideal para revendedores</li>
              <li>Lavado a máquina 30°C</li>
            </ul>
          </div>
        </div>
      </div>

      {relacionados.length > 0 && (
        <section className="mt-16 border-t border-dark-3 pt-12">
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-white">
            PRODUCTOS RELACIONADOS
          </h2>
          <div className="mt-6 flex gap-2 overflow-x-auto pb-2 md:grid md:grid-cols-4 md:overflow-visible">
            {relacionados.map((p) => (
              <div key={p.id} className="w-[45%] shrink-0 md:w-auto">
                <ProductCard producto={p} />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
