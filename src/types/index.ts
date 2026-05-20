export interface Color {
  nombre: string
  hex: string
}

export interface Producto {
  id: string
  nombre: string
  slug: string
  codigo?: string
  descripcion: string
  precio: number
  precioAnterior?: number
  categoria: string
  talles: string[]
  colores: Color[]
  imagenes: string[]
  minUnidades: number
  badge?: 'NUEVO' | 'OFERTA' | 'MÁS VENDIDO'
  activo: boolean
  destacado?: boolean
}

export interface Categoria {
  id: string
  nombre: string
  slug: string
  descripcion: string
  imagen: string
  cantidadProductos?: number
  orden: number
}

export type OrdenType = 'nuevo' | 'precio-asc' | 'precio-desc'

export interface FiltrosState {
  talles: string[]
  orden: OrdenType
}
