export const formatPrecio = (precio: number): string =>
  `$${precio.toLocaleString('es-AR')}`
