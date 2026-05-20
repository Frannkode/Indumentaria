import type { Producto } from '../../types'

interface BadgeProps {
  type: NonNullable<Producto['badge']>
}

const styles: Record<NonNullable<Producto['badge']>, string> = {
  NUEVO: 'bg-primary text-dark',
  OFERTA: 'bg-red-600 text-white',
  'MÁS VENDIDO': 'bg-dark-3 text-primary border border-primary',
}

export default function Badge({ type }: BadgeProps) {
  return (
    <span
      className={`absolute top-2 left-2 z-10 rounded-sm px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${styles[type]}`}
    >
      {type}
    </span>
  )
}
