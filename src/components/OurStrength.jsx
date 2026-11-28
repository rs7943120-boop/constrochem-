import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Boxes, Globe2, PackageCheck, Truck } from 'lucide-react'

const strengths = [
  {
    number: '01',
    title: 'Global Sourcing',
    description:
      'We source specialty and commodity chemicals for business requirements across a range of applications.',
    Icon: Globe2,
  },
  {
    number: '02',
    title: 'Import Coordination',
    description:
      'We coordinate chemical imports and procurement around product requirements and availability.',
    Icon: PackageCheck,
  },
  {
    number: '03',
    title: 'Bulk Supply Enquiries',
    description:
      'Businesses can discuss bulk requirements with our team for suitable supply options.',
    Icon: Boxes,
  },
  {
    number: '04',
    title: 'Pan-India Distribution',
    description:
      'Our distribution coordination serves business customers across India.',
    Icon: Truck,
  },
]

function OurStrength() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="strength"
      aria-labelledby="strength-heading"
      className="relative scroll-mt-24 overflow-hidden bg-[#F7F9F7] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-[#348921]/[0.07] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px]">
        <div className="grid gap-7 border-b border-slate-200 pb-9 lg:grid-cols-[1fr_0.7fr] lg:items-end lg:pb-12">
          <div>
            <p className="mb-4 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#348921]">
              <span className="h-px w-9 bg-[#348921]" />
              Our Strength
            </p>
            <h2
              id="strength-heading"
              className="max-w-3xl text-3xl font-semibold leading-tight tracking-[-0.04em] text-[#102B3A] sm:text-4xl lg:text-5xl"
            >
              Chemical sourcing, supply and distribution
              <span className="text-[#348921]"> made straightforward.</span>
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
            Constrochem Resource Pvt. Ltd. connects business customers across India with specialty and commodity chemicals through sourcing, import coordination and distribution support.
          </p>
        </div>

        <div className="grid divide-y divide-slate-200 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {strengths.map(({ number, title, description, Icon }, index) => (
            <motion.article
              key={number}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: reduceMotion ? 0 : index * 0.07 }}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              className="group px-1 py-7 sm:px-6 sm:py-8 lg:px-7 lg:py-9"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-xl border border-[#348921]/15 bg-white text-[#348921] shadow-sm transition-colors group-hover:bg-[#348921] group-hover:text-white">
                  <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span className="font-mono text-xs tracking-widest text-slate-400">
                  {number}
                </span>
              </div>
              <h3 className="mt-6 text-lg font-semibold tracking-tight text-[#102B3A]">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {description}
              </p>
            </motion.article>
          ))}
        </div>

        <div className="mt-5 flex flex-col gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-600">
            Tell us what you need and we can discuss the next steps.
          </p>
          <a
            href="#contact"
            className="group inline-flex min-h-11 items-center gap-2 self-start rounded-lg bg-[#348921] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#286E1B] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#348921] sm:self-auto"
          >
            Discuss Your Requirements
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  )
}

export default OurStrength
