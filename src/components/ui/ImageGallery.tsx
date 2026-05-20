import { useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface ImageGalleryProps {
  imagenes: string[]
  nombre: string
}

export default function ImageGallery({ imagenes, nombre }: ImageGalleryProps) {
  const [active, setActive] = useState(0)
  const [lightbox, setLightbox] = useState(false)

  const prev = () => setActive((i) => (i === 0 ? imagenes.length - 1 : i - 1))
  const next = () => setActive((i) => (i === imagenes.length - 1 ? 0 : i + 1))

  return (
    <>
      <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-dark-3">
        <button
          type="button"
          onClick={() => setLightbox(true)}
          className="h-full w-full"
        >
          <img
            src={imagenes[active]}
            alt={nombre}
            width={600}
            height={800}
            className="h-full w-full object-cover"
          />
        </button>
        {imagenes.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white transition-colors hover:bg-black/80"
              aria-label="Imagen anterior"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white transition-colors hover:bg-black/80"
              aria-label="Imagen siguiente"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {imagenes.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {imagenes.map((img, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              className={`shrink-0 overflow-hidden rounded-md border-2 transition-colors ${
                i === active ? 'border-primary' : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={img}
                alt={`${nombre} ${i + 1}`}
                loading="lazy"
                width={80}
                height={107}
                className="aspect-[3/4] w-16 object-cover md:w-20"
              />
            </button>
          ))}
        </div>
      )}

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4"
            onClick={() => setLightbox(false)}
          >
            <button
              type="button"
              onClick={() => setLightbox(false)}
              className="absolute right-4 top-4 rounded-full bg-dark-3 p-2 text-white"
              aria-label="Cerrar"
            >
              <X className="h-6 w-6" />
            </button>
            <img
              src={imagenes[active]}
              alt={nombre}
              className="max-h-[90vh] max-w-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
