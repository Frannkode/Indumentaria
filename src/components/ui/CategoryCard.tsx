import { memo } from 'react'
import { Link } from 'react-router-dom'
import type { Categoria } from '../../types'

interface CategoryCardProps {
  categoria: Categoria
}

function CategoryCard({ categoria }: CategoryCardProps) {
  return (
    <Link
      to={`/categoria/${categoria.slug}`}
      className="group relative block aspect-[4/3] overflow-hidden rounded-lg"
    >
      <img
        src={categoria.imagen}
        alt={categoria.nombre}
        loading="lazy"
        width={600}
        height={450}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20 transition-opacity duration-300 group-hover:from-black/80" />
      <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-6">
        <h3 className="font-[family-name:var(--font-display)] text-2xl text-white transition-transform duration-300 group-hover:scale-105 md:text-3xl">
          {categoria.nombre.toUpperCase()}
        </h3>
        {categoria.cantidadProductos != null && (
          <p className="mt-1 text-sm text-muted-light">
            {categoria.cantidadProductos} productos
          </p>
        )}
      </div>
    </Link>
  )
}

export default memo(CategoryCard)
