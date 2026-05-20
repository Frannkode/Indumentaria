import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import type { FiltrosState, OrdenType } from '../../types'
import { TALLES_FILTRO } from '../../data/productos'

interface FilterBarProps {
  titulo: string
  cantidad: number
  filtros: FiltrosState
  toggleTalle: (talle: string) => void
  setOrden: (orden: OrdenType) => void
  resetFiltros: () => void
}

const ordenLabels: Record<OrdenType, string> = {
  nuevo: 'Más nuevos',
  'precio-asc': 'Precio: menor a mayor',
  'precio-desc': 'Precio: mayor a menor',
}

export default function FilterBar({
  titulo,
  cantidad,
  filtros,
  toggleTalle,
  setOrden,
  resetFiltros,
}: FilterBarProps) {
  const [ordenOpen, setOrdenOpen] = useState(false)

  return (
    <div className="sticky top-14 z-40 border-b border-dark-3 bg-dark/90 backdrop-blur-md md:top-16">
      <div className="mx-auto max-w-7xl px-3 py-3 md:px-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-xl text-white md:text-2xl">
              {titulo}
            </h2>
            <p className="text-xs text-muted-light">{cantidad} productos</p>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setOrdenOpen(!ordenOpen)}
              className="flex items-center gap-1 rounded-md border border-dark-3 bg-dark-2 px-3 py-1.5 text-xs text-white"
            >
              Ordenar
              <ChevronDown
                className={`h-3 w-3 transition-transform ${ordenOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {ordenOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setOrdenOpen(false)}
                  aria-hidden
                />
                <ul className="absolute right-0 z-50 mt-1 min-w-[180px] rounded-md border border-dark-3 bg-dark-2 py-1 shadow-lg">
                  {(Object.keys(ordenLabels) as OrdenType[]).map((key) => (
                    <li key={key}>
                      <button
                        type="button"
                        onClick={() => {
                          setOrden(key)
                          setOrdenOpen(false)
                        }}
                        className={`w-full px-3 py-2 text-left text-xs transition-colors hover:bg-dark-3 ${
                          filtros.orden === key ? 'text-primary' : 'text-white'
                        }`}
                      >
                        {ordenLabels[key]}
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted-light">Talles:</span>
          <button
            type="button"
            onClick={resetFiltros}
            className={`rounded-sm px-2 py-1 text-[11px] transition-colors ${
              filtros.talles.length === 0
                ? 'bg-primary text-dark'
                : 'border border-dark-3 text-muted-light hover:border-primary/40'
            }`}
          >
            Todos
          </button>
          {TALLES_FILTRO.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => toggleTalle(t)}
              className={`rounded-sm px-2 py-1 text-[11px] transition-colors ${
                filtros.talles.includes(t)
                  ? 'bg-primary text-dark'
                  : 'border border-dark-3 text-muted-light hover:border-primary/40'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
