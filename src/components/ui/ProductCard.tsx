import { memo } from 'react'
import { Link } from 'react-router-dom'
import { Package } from 'lucide-react'
import type { Producto } from '../../types'
import { formatPrecio } from '../../utils/format'
import { waMensajeProducto } from '../../utils/whatsapp'
import Badge from './Badge'
import TallesPills from './TallesPills'
import ColorSwatches from './ColorSwatches'

interface ProductCardProps {
  producto: Producto
}

function ProductCard({ producto }: ProductCardProps) {
  const handleWhatsApp = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    window.open(waMensajeProducto(producto.nombre, producto.codigo), '_blank')
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-dark-3 bg-dark-2 transition-all duration-200 hover:border-primary/40 hover:shadow-[0_8px_24px_rgba(201,168,76,0.08)]">
      <Link to={`/producto/${producto.id}`} className="relative block aspect-[3/4] overflow-hidden">
        {producto.badge && <Badge type={producto.badge} />}
        <img
          src={producto.imagenes[0]}
          alt={producto.nombre}
          loading="lazy"
          width={400}
          height={533}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col p-3">
        <Link to={`/producto/${producto.id}`} className="block">
          <h3 className="line-clamp-2 text-sm font-medium text-white">{producto.nombre}</h3>
          {producto.codigo && (
            <p className="mt-0.5 font-mono text-[11px] text-muted">
              Código: {producto.codigo}
            </p>
          )}
        </Link>

        <div className="mt-2">
          <p className="font-[family-name:var(--font-display)] text-xl text-primary">
            {formatPrecio(producto.precio)}{' '}
            <span className="text-xs font-[family-name:var(--font-body)] font-normal text-muted-light">
              mayorista
            </span>
          </p>
          {producto.precioAnterior && (
            <p className="text-xs text-muted line-through">
              {formatPrecio(producto.precioAnterior)}
            </p>
          )}
        </div>

        <div className="mt-2 space-y-1.5">
          <TallesPills talles={producto.talles} />
          <ColorSwatches colores={producto.colores} />
        </div>

        <p className="mt-2 flex items-center gap-1 text-[11px] text-muted">
          <Package className="h-3 w-3" />
          Mínimo: {producto.minUnidades} unidades
        </p>

        <button
          type="button"
          onClick={handleWhatsApp}
          className="mt-3 w-full rounded-md bg-[#25D366] py-2 text-xs font-semibold text-white opacity-100 transition-all hover:scale-[1.02] hover:bg-[#20bd5a] md:opacity-0 md:group-hover:opacity-100"
        >
          Consultar por WhatsApp
        </button>
      </div>
    </article>
  )
}

export default memo(ProductCard)
