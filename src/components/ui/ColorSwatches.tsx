import type { Color } from '../../types'

interface ColorSwatchesProps {
  colores: Color[]
  max?: number
}

export default function ColorSwatches({ colores, max = 4 }: ColorSwatchesProps) {
  const visible = colores.slice(0, max)

  return (
    <div className="flex items-center gap-1.5">
      {visible.map((c) => (
        <span
          key={c.nombre}
          title={c.nombre}
          className="h-3 w-3 rounded-full border border-white/20 transition-transform hover:scale-110 hover:border-white"
          style={{ backgroundColor: c.hex }}
        />
      ))}
      {colores.length > max && (
        <span className="text-[10px] text-muted">+{colores.length - max}</span>
      )}
    </div>
  )
}
