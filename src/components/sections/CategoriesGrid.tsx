import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { categorias } from '../../data/categorias'
import CategoryCard from '../ui/CategoryCard'
import SectionTitle from '../ui/SectionTitle'

export default function CategoriesGrid() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const sorted = [...categorias].sort((a, b) => a.orden - b.orden)

  return (
    <section className="py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-3 md:px-4">
        <SectionTitle title="NUESTRAS CATEGORÍAS" centered />

        <div ref={ref} className="mt-10 grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-4">
          {sorted.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.5 }}
            >
              <CategoryCard categoria={cat} />
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/categorias"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary-dark"
          >
            Ver todas las categorías →
          </Link>
        </div>
      </div>
    </section>
  )
}
