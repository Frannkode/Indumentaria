import type { Color, Producto } from '../types'
import { IMAGENES_PRODUCTO } from './imagenes'

const coloresBasicos: Color[] = [
  { nombre: 'Negro', hex: '#1a1a1a' },
  { nombre: 'Blanco', hex: '#f5f5f5' },
  { nombre: 'Gris', hex: '#6b7280' },
]

const tallesStd = ['S', 'M', 'L', 'XL', 'XXL']
const tallesCompletos = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

type Seed = {
  prefix: string
  categoria: string
  items: Array<{
    num: number
    nombre: string
    slug: string
    precio: number
    precioAnterior?: number
    descripcion: string
    talles?: string[]
    colores?: Color[]
    minUnidades?: number
    badge?: Producto['badge']
    destacado?: boolean
  }>
}

const seeds: Seed[] = [
  {
    prefix: 'REM',
    categoria: 'remeras',
    items: [
      {
        num: 1,
        nombre: 'Remera Oversize Básica',
        slug: 'remera-oversize-basica',
        precio: 8500,
        precioAnterior: 10000,
        descripcion:
          'Remera oversize 100% algodón peinado 190g. Corte amplio con costuras reforzadas. Ideal para estampar o usar como base.',
        colores: [
          ...coloresBasicos,
          { nombre: 'Azul marino', hex: '#1e3a5f' },
        ],
        badge: 'MÁS VENDIDO',
        destacado: true,
      },
      {
        num: 2,
        nombre: 'Remera Manga Larga Lisa',
        slug: 'remera-manga-larga-lisa',
        precio: 9200,
        descripcion:
          'Remera manga larga de algodón jersey. Corte semi-entallado. Cuello redondo ribeteado.',
        talles: tallesCompletos,
        colores: [
          { nombre: 'Negro', hex: '#1a1a1a' },
          { nombre: 'Bordo', hex: '#7f1d1d' },
          { nombre: 'Verde botella', hex: '#1a3a2a' },
        ],
        badge: 'NUEVO',
        destacado: true,
      },
      {
        num: 3,
        nombre: 'Remera Estampada Urban',
        slug: 'remera-estampada-urban',
        precio: 9800,
        descripcion: 'Remera con estampa frontal de alta definición. Algodón ring-spun 180g.',
        badge: 'NUEVO',
        destacado: true,
      },
      {
        num: 4,
        nombre: 'Musculosa Deportiva',
        slug: 'musculosa-deportiva',
        precio: 7200,
        precioAnterior: 8500,
        descripcion: 'Musculosa liviana para entrenamiento. Secado rápido y costuras planas.',
        talles: ['S', 'M', 'L', 'XL'],
        badge: 'OFERTA',
        destacado: true,
      },
      {
        num: 5,
        nombre: 'Remera Polo Mayorista',
        slug: 'remera-polo-mayorista',
        precio: 10500,
        descripcion: 'Polo piqué con cuello y botones. Ideal para uniformes y revendedores.',
        destacado: true,
      },
      {
        num: 6,
        nombre: 'Remera Básica Premium',
        slug: 'remera-basica-premium',
        precio: 7800,
        descripcion: 'Remera básica cuello redondo. Algodón 24/1 combed. Colores surtidos.',
        destacado: true,
      },
    ],
  },
  {
    prefix: 'BUZ',
    categoria: 'buzos',
    items: [
      {
        num: 1,
        nombre: 'Buzo Canguro Frisa',
        slug: 'buzo-canguro-frisa',
        precio: 18500,
        precioAnterior: 21000,
        descripcion: 'Buzo canguro frisa pesada 330g. Capucha doble y bolsillo canguro.',
        badge: 'MÁS VENDIDO',
        destacado: true,
      },
      {
        num: 2,
        nombre: 'Hoodie Oversize',
        slug: 'hoodie-oversize',
        precio: 19800,
        descripcion: 'Hoodie oversize con interior afelpado. Puños y cintura ribeteados.',
        badge: 'NUEVO',
        destacado: true,
      },
      {
        num: 3,
        nombre: 'Buzo Cuello Redondo',
        slug: 'buzo-cuello-redondo',
        precio: 16200,
        descripcion: 'Buzo clásico cuello redondo. Frisa suave ideal para entretiempo.',
        destacado: true,
      },
      {
        num: 4,
        nombre: 'Buzo Deportivo Dry Fit',
        slug: 'buzo-deportivo-dry-fit',
        precio: 14500,
        precioAnterior: 16800,
        descripcion: 'Buzo deportivo liviano con tecnología de secado rápido.',
        badge: 'OFERTA',
      },
      {
        num: 5,
        nombre: 'Buzo Cierre Completo',
        slug: 'buzo-cierre-completo',
        precio: 21500,
        descripcion: 'Buzo con cierre YKK. Ideal para equipos y merchandising.',
},
      {
        num: 6,
        nombre: 'Buzo Crop Mujer',
        slug: 'buzo-crop-mujer',
        precio: 17200,
        descripcion: 'Buzo crop con corte femenino. Frisa premium 300g.',
        talles: ['XS', 'S', 'M', 'L'],
        badge: 'NUEVO',
        destacado: true,
      },
    ],
  },
  {
    prefix: 'PAN',
    categoria: 'pantalones',
    items: [
      {
        num: 1,
        nombre: 'Jogger Básico Frisa',
        slug: 'jogger-basico-frisa',
        precio: 14200,
        descripcion: 'Jogger con puño y cordón. Bolsillos laterales. Frisa 280g.',
        badge: 'MÁS VENDIDO',
        destacado: true,
      },
      {
        num: 2,
        nombre: 'Pantalón Cargo',
        slug: 'pantalon-cargo',
        precio: 16800,
        descripcion: 'Cargo con bolsillos laterales. Tela resistente gabardina stretch.',
        badge: 'NUEVO',
        destacado: true,
      },
      {
        num: 3,
        nombre: 'Pantalón Gabardina',
        slug: 'pantalon-gabardina',
        precio: 15500,
        precioAnterior: 17800,
        descripcion: 'Pantalón de gabardina clásico. Corte recto y cierre metalizado.',
        badge: 'OFERTA',
      },
      {
        num: 4,
        nombre: 'Jogger Deportivo',
        slug: 'jogger-deportivo',
        precio: 12800,
        descripcion: 'Jogger liviano para running y gym. Secado rápido.',
},
      {
        num: 5,
        nombre: 'Pantalón Wide Leg',
        slug: 'pantalon-wide-leg',
        precio: 17500,
        descripcion: 'Pantalón wide leg tendencia. Tela fluida y cintura elástica.',
        destacado: true,
      },
      {
        num: 6,
        nombre: 'Pantalón Chino Mayorista',
        slug: 'pantalon-chino-mayorista',
        precio: 14900,
        descripcion: 'Chino clásico para trabajo o casual. Colores surtidos.',
},
    ],
  },
  {
    prefix: 'BER',
    categoria: 'bermudas',
    items: [
      {
        num: 1,
        nombre: 'Bermuda Deportiva',
        slug: 'bermuda-deportiva',
        precio: 9800,
        descripcion: 'Bermuda deportiva con bolsillos. Tela liviana y respirable.',
        badge: 'MÁS VENDIDO',
        destacado: true,
      },
      {
        num: 2,
        nombre: 'Bermuda Jean',
        slug: 'bermuda-jean',
        precio: 11200,
        descripcion: 'Bermuda de jean desgastado. Elastizado para mayor comodidad.',
        badge: 'NUEVO',
        destacado: true,
      },
      {
        num: 3,
        nombre: 'Bermuda Cargo Verano',
        slug: 'bermuda-cargo-verano',
        precio: 10500,
        precioAnterior: 12000,
        descripcion: 'Bermuda cargo con bolsillos utilitarios. Ideal temporada cálida.',
        badge: 'OFERTA',
      },
      {
        num: 4,
        nombre: 'Bermuda Chino',
        slug: 'bermuda-chino',
        precio: 9900,
        descripcion: 'Bermuda chino clásica. Tela gabardina stretch.',
},
      {
        num: 5,
        nombre: 'Bermuda Running',
        slug: 'bermuda-running',
        precio: 8900,
        descripcion: 'Bermuda running con interior de malla. Ultra liviana.',
},
      {
        num: 6,
        nombre: 'Bermuda Gabardina',
        slug: 'bermuda-gabardina',
        precio: 10200,
        descripcion: 'Bermuda de gabardina con cintura ajustable.',
        destacado: true,
      },
    ],
  },
  {
    prefix: 'CON',
    categoria: 'conjuntos',
    items: [
      {
        num: 1,
        nombre: 'Conjunto Deportivo Premium',
        slug: 'conjunto-deportivo-premium',
        precio: 24500,
        descripcion: 'Conjunto buzo + jogger deportivo. Tela premium con logo bordado.',
        badge: 'MÁS VENDIDO',
        destacado: true,
      },
      {
        num: 2,
        nombre: 'Conjunto Frisa Invierno',
        slug: 'conjunto-frisa-invierno',
        precio: 26800,
        descripcion: 'Set completo frisa pesada. Ideal revendedores temporada fría.',
        badge: 'NUEVO',
        destacado: true,
      },
      {
        num: 3,
        nombre: 'Conjunto Casual Verano',
        slug: 'conjunto-casual-verano',
        precio: 19800,
        descripcion: 'Remera + bermuda combinados. Colores coordinados.',
},
      {
        num: 4,
        nombre: 'Conjunto Training',
        slug: 'conjunto-training',
        precio: 22500,
        precioAnterior: 25500,
        descripcion: 'Set training dry fit. Musculosa + short deportivo.',
        badge: 'OFERTA',
        destacado: true,
      },
      {
        num: 5,
        nombre: 'Conjunto Hoodie + Jogger',
        slug: 'conjunto-hoodie-jogger',
        precio: 28900,
        descripcion: 'Hoodie oversize + jogger a juego. Pack mayorista.',
        destacado: true,
      },
      {
        num: 6,
        nombre: 'Conjunto Mujer Crop',
        slug: 'conjunto-mujer-crop',
        precio: 23200,
        descripcion: 'Buzo crop + jogger femenino. Línea exclusiva.',
        talles: ['XS', 'S', 'M', 'L'],
        badge: 'NUEVO',
        destacado: true,
      },
    ],
  },
  {
    prefix: 'ACC',
    categoria: 'accesorios',
    items: [
      {
        num: 1,
        nombre: 'Gorra Trucker Mayorista',
        slug: 'gorra-trucker-mayorista',
        precio: 4500,
        descripcion: 'Gorra trucker ajustable. Panel frontal para bordado.',
        talles: ['Único'],
        colores: [
          { nombre: 'Negro', hex: '#1a1a1a' },
          { nombre: 'Blanco', hex: '#f5f5f5' },
          { nombre: 'Rojo', hex: '#dc2626' },
        ],
minUnidades: 12,
        badge: 'MÁS VENDIDO',
        destacado: true,
      },
      {
        num: 2,
        nombre: 'Riñonera Urbana',
        slug: 'rinonera-urbana',
        precio: 6200,
        descripcion: 'Riñonera con cierre YKK y correa ajustable.',
        talles: ['Único'],
minUnidades: 10,
        badge: 'NUEVO',
        destacado: true,
      },
      {
        num: 3,
        nombre: 'Pack Medias x3',
        slug: 'pack-medias-x3',
        precio: 3200,
        descripcion: 'Pack de 3 pares de medias algodón. Talles surtidos.',
        talles: ['S/M', 'L/XL'],
minUnidades: 20,
      },
      {
        num: 4,
        nombre: 'Gorra Snapback',
        slug: 'gorra-snapback',
        precio: 4800,
        precioAnterior: 5500,
        descripcion: 'Snapback plana con broche ajustable.',
        talles: ['Único'],
minUnidades: 12,
        badge: 'OFERTA',
        destacado: true,
      },
      {
        num: 5,
        nombre: 'Mochila Urbana',
        slug: 'mochila-urbana',
        precio: 12500,
        descripcion: 'Mochila 20L con compartimento notebook. Ideal revendedores.',
        talles: ['Único'],
minUnidades: 6,
      },
      {
        num: 6,
        nombre: 'Bufanda Frisa',
        slug: 'bufanda-frisa',
        precio: 3800,
        descripcion: 'Bufanda frisa suave. Colores surtidos por pack.',
        talles: ['Único'],
minUnidades: 15,
        destacado: true,
      },
    ],
  },
]

const buildProductos = (): Producto[] => {
  const list: Producto[] = []
  for (const { prefix, categoria, items } of seeds) {
    for (const item of items) {
      const id = `${prefix.toLowerCase()}-${String(item.num).padStart(3, '0')}`
      list.push({
        id,
        nombre: item.nombre,
        slug: item.slug,
        codigo: `${prefix}-${String(item.num).padStart(3, '0')}`,
        descripcion: item.descripcion,
        precio: item.precio,
        precioAnterior: item.precioAnterior,
        categoria,
        talles: item.talles ?? tallesStd,
        colores: item.colores ?? coloresBasicos,
        imagenes: IMAGENES_PRODUCTO[id] ?? [],
        minUnidades: item.minUnidades ?? 6,
        badge: item.badge,
        activo: true,
        destacado: item.destacado ?? false,
      })
    }
  }
  return list
}

export const productos: Producto[] = buildProductos()

export const getProductosByCategoria = (slug: string): Producto[] =>
  productos.filter((p) => p.categoria === slug && p.activo)

export const getProductoById = (id: string): Producto | undefined =>
  productos.find((p) => p.id === id)

export const getDestacados = (): Producto[] =>
  productos.filter((p) => p.destacado && p.activo).slice(0, 8)

export const TALLES_FILTRO = ['XS', 'S', 'M', 'L', 'XL', 'XXL'] as const
