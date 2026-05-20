/**
 * Fotos reales de ropa — Pexels (licencia libre, CDN estable).
 * 4 imágenes por producto para la galería del detalle.
 */
export const pexels = (id: number, w = 800) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${Math.round((w * 4) / 3)}&fit=crop`

export const IMAGENES_PRODUCTO: Record<string, string[]> = {
  // ── REMERAS ─────────────────────────────────────────────
  'rem-001': [pexels(6311392), pexels(7772640), pexels(6311391), pexels(1040945)],
  'rem-002': [pexels(1619317), pexels(6311570), pexels(1488456), pexels(1536619)],
  'rem-003': [pexels(9341770), pexels(9832687), pexels(1183266), pexels(1043474)],
  'rem-004': [pexels(7687672), pexels(2292953), pexels(1656684), pexels(1751758)],
  'rem-005': [pexels(1488457), pexels(1927258), pexels(6311390), pexels(6769347)],
  'rem-006': [pexels(1927259), pexels(6311392), pexels(7772640), pexels(1751758)],

  // ── BUZOS ───────────────────────────────────────────────
  'buz-001': [pexels(7671166), pexels(4910373), pexels(2058662), pexels(4910383)],
  'buz-002': [pexels(6311652), pexels(8167379), pexels(6769347), pexels(7671166)],
  'buz-003': [pexels(2058662), pexels(8167379), pexels(4910373), pexels(6311652)],
  'buz-004': [pexels(6311485), pexels(3363726), pexels(2833037), pexels(2884116)],
  'buz-005': [pexels(7671166), pexels(6769347), pexels(2058662), pexels(8167379)],
  'buz-006': [pexels(8167379), pexels(9341770), pexels(6311652), pexels(4910383)],

  // ── PANTALONES ──────────────────────────────────────────
  'pan-001': [pexels(1926769), pexels(3767988), pexels(1598507), pexels(1598505)],
  'pan-002': [pexels(4672420), pexels(2440471), pexels(2440472), pexels(3054691)],
  'pan-003': [pexels(1598505), pexels(2448549), pexels(2478546), pexels(3054692)],
  'pan-004': [pexels(3363726), pexels(2292953), pexels(3767988), pexels(2693881)],
  'pan-005': [pexels(4210863), pexels(4210864), pexels(1926769), pexels(2453807)],
  'pan-006': [pexels(1598507), pexels(4672420), pexels(4280275), pexels(4283389)],

  // ── BERMUDAS ────────────────────────────────────────────
  'ber-001': [pexels(2373337), pexels(4066293), pexels(9854891), pexels(4210863)],
  'ber-002': [pexels(4210864), pexels(2373337), pexels(1926769), pexels(4066293)],
  'ber-003': [pexels(9854891), pexels(3054691), pexels(2373337), pexels(2440472)],
  'ber-004': [pexels(4066293), pexels(1598505), pexels(4210863), pexels(9854891)],
  'ber-005': [pexels(2292953), pexels(2833037), pexels(3363726), pexels(2884116)],
  'ber-006': [pexels(2373337), pexels(4210864), pexels(2440471), pexels(4066293)],

  // ── CONJUNTOS ───────────────────────────────────────────
  'con-001': [pexels(6311485), pexels(2292953), pexels(3363726), pexels(2833037)],
  'con-002': [pexels(7671166), pexels(3767988), pexels(1926769), pexels(8167379)],
  'con-003': [pexels(6311392), pexels(2373337), pexels(7772640), pexels(9854891)],
  'con-004': [pexels(2292953), pexels(6311485), pexels(7687672), pexels(2884116)],
  'con-005': [pexels(7671166), pexels(3767988), pexels(2058662), pexels(1926769)],
  'con-006': [pexels(8167379), pexels(6311485), pexels(9341770), pexels(3363726)],

  // ── ACCESORIOS ──────────────────────────────────────────
  'acc-001': [pexels(4485122), pexels(4485123), pexels(4485131), pexels(362110)],
  'acc-002': [pexels(1552617), pexels(1152077), pexels(4485133), pexels(4485134)],
  'acc-003': [pexels(325876), pexels(4039002), pexels(4485135), pexels(4485136)],
  'acc-004': [pexels(4485137), pexels(4485138), pexels(4485139), pexels(362110)],
  'acc-005': [pexels(1152077), pexels(4485140), pexels(1552617), pexels(4485141)],
  'acc-006': [pexels(1124468), pexels(4485142), pexels(4485143), pexels(325876)],
}

export const IMAGENES_CATEGORIA: Record<string, string> = {
  remeras: pexels(6311392, 1200),
  buzos: pexels(7671166, 1200),
  pantalones: pexels(1926769, 1200),
  bermudas: pexels(2373337, 1200),
  conjuntos: pexels(6311485, 1200),
  accesorios: pexels(4485122, 1200),
}

/** Tienda / perchero — hero fullscreen */
export const HERO_IMAGEN = pexels(9832687, 1920)
