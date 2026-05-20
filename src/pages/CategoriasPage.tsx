import { categorias } from '../data/categorias'
import CategoryCard from '../components/ui/CategoryCard'
import Breadcrumb from '../components/ui/Breadcrumb'
import { usePageMeta } from '../hooks/usePageMeta'

export default function CategoriasPage() {
  usePageMeta('Categorías', 'Explorá todas las categorías de ropa al por mayor.')

  const sorted = [...categorias].sort((a, b) => a.orden - b.orden)

  return (
    <div className="mx-auto max-w-7xl px-3 py-8 md:px-4 md:py-12">
      <Breadcrumb
        items={[
          { label: 'Inicio', to: '/' },
          { label: 'Categorías' },
        ]}
      />
      <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl text-white md:text-5xl">
        TODAS LAS CATEGORÍAS
      </h1>
      <div className="mt-2 h-0.5 w-16 bg-primary" />

      <div className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
        {sorted.map((c) => (
          <CategoryCard key={c.id} categoria={c} />
        ))}
      </div>
    </div>
  )
}
