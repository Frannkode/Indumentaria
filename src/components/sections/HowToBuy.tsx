import { BookOpen, MessageCircle, Package } from 'lucide-react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const steps = [
  {
    num: '01',
    icon: BookOpen,
    title: 'Elegí tus productos',
    desc: 'Navegá el catálogo y anotá los códigos.',
  },
  {
    num: '02',
    icon: MessageCircle,
    title: 'Mandanos tu pedido',
    desc: 'Por WhatsApp con el detalle de tu pedido.',
  },
  {
    num: '03',
    icon: Package,
    title: 'Coordinamos el envío',
    desc: 'A todo el país o retiro en local. Simple y rápido.',
  },
]

export default function HowToBuy() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section className="bg-dark-2 py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-3 md:px-4">
        <h2 className="text-center font-[family-name:var(--font-display)] text-4xl text-white md:text-5xl">
          ¿CÓMO FUNCIONA?
        </h2>
        <div className="mx-auto mt-2 h-0.5 w-16 bg-primary" />

        <div
          ref={ref}
          className="relative mt-12 grid gap-10 md:grid-cols-3 md:gap-8"
        >
          <div className="absolute top-12 right-[16%] left-[16%] hidden h-px bg-primary/20 md:block" />

          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15 }}
              className="relative text-center"
            >
              <span className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 font-[family-name:var(--font-display)] text-7xl text-primary/10">
                {step.num}
              </span>
              <div className="relative mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-primary/30 bg-dark-3">
                <step.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-medium text-white">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-light">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
