import { useMemo, useState } from 'react'
import type { Producto, FiltrosState, OrdenType } from '../types'

export const useFilteredProducts = (productos: Producto[]) => {
  const [filtros, setFiltros] = useState<FiltrosState>({
    talles: [],
    orden: 'nuevo',
  })

  const productosFiltrados = useMemo(() => {
    let result = [...productos]

    if (filtros.talles.length > 0) {
      result = result.filter((p) =>
        filtros.talles.some((t) => p.talles.includes(t)),
      )
    }

    if (filtros.orden === 'precio-asc') {
      result.sort((a, b) => a.precio - b.precio)
    } else if (filtros.orden === 'precio-desc') {
      result.sort((a, b) => b.precio - a.precio)
    }

    return result
  }, [productos, filtros])

  const toggleTalle = (talle: string) => {
    setFiltros((prev) => ({
      ...prev,
      talles: prev.talles.includes(talle)
        ? prev.talles.filter((t) => t !== talle)
        : [...prev.talles, talle],
    }))
  }

  const setOrden = (orden: OrdenType) => {
    setFiltros((prev) => ({ ...prev, orden }))
  }

  const resetFiltros = () => {
    setFiltros({ talles: [], orden: 'nuevo' })
  }

  return { productosFiltrados, filtros, toggleTalle, setOrden, resetFiltros }
}
