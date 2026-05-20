import type { Categoria } from '../types'
import { IMAGENES_CATEGORIA } from './imagenes'

export const categorias: Categoria[] = [
  {
    id: 'cat-1',
    nombre: 'Remeras',
    slug: 'remeras',
    descripcion: 'Remeras básicas, oversize, estampadas y musculosas al por mayor',
    imagen: IMAGENES_CATEGORIA.remeras,
    cantidadProductos: 24,
    orden: 1,
  },
  {
    id: 'cat-2',
    nombre: 'Buzos',
    slug: 'buzos',
    descripcion: 'Buzos frisa, canguro y hoodie para toda la temporada',
    imagen: IMAGENES_CATEGORIA.buzos,
    cantidadProductos: 18,
    orden: 2,
  },
  {
    id: 'cat-3',
    nombre: 'Pantalones',
    slug: 'pantalones',
    descripcion: 'Joggers, cargo y pantalones de gabardina al por mayor',
    imagen: IMAGENES_CATEGORIA.pantalones,
    cantidadProductos: 15,
    orden: 3,
  },
  {
    id: 'cat-4',
    nombre: 'Bermudas',
    slug: 'bermudas',
    descripcion: 'Bermudas deportivas y de jean para verano',
    imagen: IMAGENES_CATEGORIA.bermudas,
    cantidadProductos: 12,
    orden: 4,
  },
  {
    id: 'cat-5',
    nombre: 'Conjuntos',
    slug: 'conjuntos',
    descripcion: 'Conjuntos deportivos y casuales combinados',
    imagen: IMAGENES_CATEGORIA.conjuntos,
    cantidadProductos: 10,
    orden: 5,
  },
  {
    id: 'cat-6',
    nombre: 'Accesorios',
    slug: 'accesorios',
    descripcion: 'Gorras, riñoneras, medias y más complementos',
    imagen: IMAGENES_CATEGORIA.accesorios,
    cantidadProductos: 20,
    orden: 6,
  },
]

export const getCategoriaBySlug = (slug: string): Categoria | undefined =>
  categorias.find((c) => c.slug === slug)
