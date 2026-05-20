import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { waMensajeGeneral } from '../../utils/whatsapp'
import { HERO_IMAGEN } from '../../data/imagenes'

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden">
      <img
        src={HERO_IMAGEN}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-dark" />

      <div className="relative z-10 mx-auto max-w-7xl px-3 pt-[20vh] pb-16 text-center md:px-4">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="inline-block rounded-sm border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-medium uppercase tracking-widest text-primary"
        >
          Temporada 2025
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-4 font-[family-name:var(--font-display)] text-5xl leading-none text-white md:text-8xl"
        >
          MODA AL POR MAYOR
          <br />
          <span className="text-primary">SIN LÍMITES</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mx-auto mt-4 max-w-lg text-base text-muted-light"
        >
          Pedidos mínimos desde 6 unidades · Envíos a todo el país
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Link
            to="/categorias"
            className="w-full rounded-md bg-primary px-8 py-3 text-sm font-semibold text-dark shadow-[0_4px_16px_rgba(201,168,76,0.25)] transition-all hover:scale-[1.02] hover:bg-primary-dark sm:w-auto"
          >
            Ver catálogo
          </Link>
          <a
            href={waMensajeGeneral()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-md border border-white px-8 py-3 text-sm font-semibold text-white transition-all hover:scale-[1.02] hover:bg-white/10 sm:w-auto"
          >
            Hacer pedido por WA
          </a>
        </motion.div>
      </div>
    </section>
  )
}
