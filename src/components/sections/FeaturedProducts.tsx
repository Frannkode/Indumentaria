import { Link } from 'react-router-dom'
import { getDestacados } from '../../data/productos'
import ProductCard from '../ui/ProductCard'
import SectionTitle from '../ui/SectionTitle'

export default function FeaturedProducts() {
  const destacados = getDestacados()

  return (
    <section className="py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-3 md:px-4">
        <SectionTitle title="PRODUCTOS DESTACADOS" centered />

        <div className="mt-10 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4">
          {destacados.map((p) => (
            <ProductCard key={p.id} producto={p} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/categorias"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-dark"
          >
            Ver catálogo completo →
          </Link>
        </div>
      </div>
    </section>
  )
}
