import Hero from '../components/sections/Hero'
import CategoriesGrid from '../components/sections/CategoriesGrid'
import HowToBuy from '../components/sections/HowToBuy'
import FeaturedProducts from '../components/sections/FeaturedProducts'
import WhatsAppBanner from '../components/sections/WhatsAppBanner'
import { usePageMeta } from '../hooks/usePageMeta'

export default function HomePage() {
  usePageMeta(
    'Inicio',
    'Moda al por mayor. Catálogo de remeras, buzos, pantalones y más. Pedidos por WhatsApp.',
  )

  return (
    <>
      <Hero />
      <CategoriesGrid />
      <HowToBuy />
      <FeaturedProducts />
      <WhatsAppBanner />
    </>
  )
}
