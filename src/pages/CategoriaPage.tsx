import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Shirt } from 'lucide-react'
import { getCategoriaBySlug } from '../data/categorias'
import { getProductosByCategoria } from '../data/productos'
import { useFilteredProducts } from '../hooks/useFilteredProducts'
import { usePageMeta } from '../hooks/usePageMeta'
import Breadcrumb from '../components/ui/Breadcrumb'
import FilterBar from '../components/ui/FilterBar'
import ProductCard from '../components/ui/ProductCard'
import ProductSkeleton from '../components/ui/ProductSkeleton'

const PAGE_SIZE = 12

export default function CategoriaPage() {
  const { slug = '' } = useParams()
  const categoria = getCategoriaBySlug(slug)
  const productosBase = getProductosByCategoria(slug)
  const { productosFiltrados, filtros, toggleTalle, setOrden, resetFiltros } =
    useFilteredProducts(productosBase)

  const [loading, setLoading] = useState(true)
  const [visible, setVisible] = useState(PAGE_SIZE)

  usePageMeta(
    categoria?.nombre ?? 'Categoría',
    categoria?.descripcion ?? 'Catálogo mayorista',
  )

  useEffect(() => {
    setLoading(true)
    setVisible(PAGE_SIZE)
    const t = setTimeout(() => setLoading(false), 300)
    return () => clearTimeout(t)
  }, [slug])

  if (!categoria) {
    return (
      <div className="mx-auto max-w-7xl px-3 py-20 text-center">
        <p className="text-muted-light">Categoría no encontrada</p>
        <Link to="/categorias" className="mt-4 inline-block text-primary">
          Volver a categorías
        </Link>
      </div>
    )
  }

  const visibleProducts = productosFiltrados.slice(0, visible)
  const hasMore = visible < productosFiltrados.length

  return (
    <>
      <div
        className="relative flex h-[180px] items-end bg-cover bg-center md:h-[240px]"
        style={{ backgroundImage: `url(${categoria.imagen})` }}
      >
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-3 pb-6 md:px-4">
          <Breadcrumb
            items={[
              { label: 'Inicio', to: '/' },
              { label: 'Categorías', to: '/categorias' },
              { label: categoria.nombre },
            ]}
          />
          <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl text-white md:text-5xl">
            {categoria.nombre.toUpperCase()}
          </h1>
          <p className="text-sm text-muted-light">
            {productosFiltrados.length} productos disponibles
          </p>
        </div>
      </div>

      <FilterBar
        titulo={categoria.nombre}
        cantidad={productosFiltrados.length}
        filtros={filtros}
        toggleTalle={toggleTalle}
        setOrden={setOrden}
        resetFiltros={resetFiltros}
      />

      <div className="mx-auto max-w-7xl px-3 py-6 md:px-4 md:py-8">
        {loading ? (
          <div className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        ) : productosFiltrados.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <Shirt className="mb-4 h-16 w-16 text-muted" />
            <p className="text-lg text-white">No hay productos en esta categoría</p>
            <Link
              to="/categorias"
              className="mt-4 rounded-md border border-primary px-6 py-2 text-sm text-primary hover:bg-primary/10"
            >
              Volver a categorías
            </Link>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
              {visibleProducts.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <ProductCard producto={p} />
                </motion.div>
              ))}
            </div>

            {hasMore && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setVisible((v) => v + PAGE_SIZE)}
                  className="rounded-md border border-primary px-8 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-dark"
                >
                  Cargar más productos
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </>
  )
}
