import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'

export default function NotFoundPage() {
  usePageMeta('Página no encontrada')

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-3 text-center">
      <p className="font-[family-name:var(--font-display)] text-8xl text-primary">404</p>
      <h1 className="mt-4 text-xl text-white">Página no encontrada</h1>
      <p className="mt-2 text-sm text-muted-light">
        La página que buscás no existe o fue movida.
      </p>
      <Link
        to="/"
        className="mt-8 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-dark"
      >
        Volver al inicio
      </Link>
    </div>
  )
}
