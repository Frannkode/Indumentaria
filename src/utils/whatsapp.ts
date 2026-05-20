const WHATSAPP_NUMBER = '5493412553420'

export const waLink = (mensaje: string): string => {
  const encoded = encodeURIComponent(mensaje)
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`
}

export const waMensajeGeneral = (): string =>
  waLink('Hola! Quiero hacer un pedido al por mayor.')

export const waMensajeProducto = (
  nombre: string,
  codigo?: string,
  talle?: string,
  color?: string,
): string => {
  let msg = `Hola! Me interesa el producto:\n*${nombre}*`
  if (codigo) msg += ` (Código: ${codigo})`
  if (talle || color) {
    const parts = [talle && `Talle: ${talle}`, color && `Color: ${color}`].filter(Boolean)
    msg += `\n${parts.join(' | ')}`
  }
  msg += '\n¿Pueden darme más info sobre disponibilidad y envío?'
  return waLink(msg)
}

export const waMensajeCatalogo = (categoria: string): string =>
  waLink(`Hola! Quiero ver el catálogo completo de *${categoria}*. ¿Pueden enviarme info?`)

export const waMensajeContacto = (data: {
  nombre: string
  email: string
  whatsapp: string
  categorias: string[]
  mensaje: string
}): string => {
  const cats = data.categorias.length > 0 ? data.categorias.join(', ') : 'No especificadas'
  const msg = `Hola! Soy *${data.nombre}*.\nEmail: ${data.email}\nWhatsApp: ${data.whatsapp}\nCategorías de interés: ${cats}\n\n${data.mensaje}`
  return waLink(msg)
}

export const WHATSAPP_DISPLAY = '+54 9 341 255-3420'
