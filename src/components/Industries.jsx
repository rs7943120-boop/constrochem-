
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import adhesivesImage from '../assets/home indusries/Adhesives & Sealants.png'
import lubricantsImage from '../assets/home indusries/Lubricants.png'
import paintsImage from '../assets/home indusries/Paints & Coatings.png'
import plasticsImage from '../assets/home indusries/Plastics & Polymers.png'
import printingInksImage from '../assets/home indusries/Printing Inks.png'
import rubberImage from '../assets/home indusries/Rubber & Tyres.png'

const industries = [
  {
    title: 'Paints & Coatings',
    description:
      'Materials for coating and surface-protection formulations.',
    image: paintsImage,
    alt: 'Paint colours and coating materials',
  },
  {
    title: 'Printing Inks',
    description:
      'Chemical materials and additives for printing ink applications.',
    image: printingInksImage,
    alt: 'Printing inks and colour materials',
  },
  {
    title: 'Adhesives & Sealants',
    description:
      'Resins, curing agents and ingredients for adhesive formulations.',
    image: adhesivesImage,
    alt: 'Industrial tools and adhesive application',
  },
  {
    title: 'Plastics & Polymers',
    description:
      'Selected additives and materials for polymer applications.',
    image: plasticsImage,
    alt: 'Polypropylene plastic granules',
  },
  {
    title: 'Rubber & Tyres',
    description:
      'Industrial chemical solutions for rubber processing and tyre applications.',
    image: rubberImage,
    alt: 'Automotive tyres and rubber applications',
  },
  {
    title: 'Lubricants',
    description:
      'Explore additives and chemical ingredients for lubricant formulations.',
    image: lubricantsImage,
    alt: 'Industrial machinery and lubrication',
  },
]

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
}

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

function Industries() {
  const reduceMotion = useReducedMotion()
  const initialState = reduceMotion ? false : 'hidden'

  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="relative isolate overflow-hidden bg-[#F5F9F5] px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24"
    >
      {/* Soft green background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full bg-[#CDE8D2]/50 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-[#D8EBE3]/60 blur-3xl"
      />

      <div className="mx-auto max-w-[1500px]">
        {/* Heading */}
        <motion.div
          initial={initialState}
          whileInView="show"
          variants={{
            hidden: { opacity: 0, y: 20 },
            show: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.6 },
            },
          }}
          viewport={{ once: true, amount: 0.3 }}
          className="mb-9 flex flex-col gap-5 md:mb-11 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="mb-3 text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#087744]">
              Solutions Across Sectors
            </p>

            <h2
              id="industries-heading"
              className="text-3xl font-bold leading-tight tracking-[-0.04em] text-[#102B3A] sm:text-4xl lg:text-5xl"
            >
              Industries We Serve
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Helping businesses source chemicals for their
              processes and end products.
            </p>
          </div>

          <motion.a
            href="#contact"
            whileHover={reduceMotion ? undefined : { x: 4 }}
            className="group inline-flex w-fit shrink-0 items-center gap-2 text-sm font-bold text-[#087744] focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#348921]"
          >
            Find a suitable product

            <ArrowRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </motion.a>
        </motion.div>

        {/* Industry image cards */}
        <motion.div
          variants={containerVariants}
          initial={initialState}
          whileInView="show"
          viewport={{ once: true, amount: 0.08 }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {industries.map((industry) => (
            <motion.article
              key={industry.title}
              variants={cardVariants}
              whileHover={
                reduceMotion
                  ? undefined
                  : {
                      y: -5,
                      transition: { duration: 0.25 },
                    }
              }
              className="group relative isolate min-h-[260px] overflow-hidden rounded-2xl border border-white/70 bg-[#102B3A] shadow-sm transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(16,43,58,0.18)] sm:min-h-[285px] lg:min-h-[300px]"
            >
              {/* Background image */}
              <motion.img
                src={industry.image}
                alt={industry.alt}
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.style.display = 'none'
                }}
                whileHover={
                  reduceMotion ? undefined : { scale: 1.07 }
                }
                transition={{
                  duration: 0.65,
                  ease: 'easeOut',
                }}
                className="absolute inset-0 -z-20 h-full w-full object-cover"
              />

              {/* Dark overlay for readable text */}
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-gradient-to-t from-[#061923] via-[#102B3A]/55 to-[#102B3A]/10 transition-colors duration-300 group-hover:via-[#102B3A]/65"
              />

              {/* Green accent */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-1 bg-[#55A83B] transition-all duration-300 group-hover:h-1.5"
              />

              {/* Text content */}
              <div className="flex min-h-[260px] flex-col justify-end p-6 sm:min-h-[285px] sm:p-7 lg:min-h-[300px]">
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#B9E6A8]">
                  Chemical Solutions
                </p>

                <h3 className="max-w-[90%] text-xl font-bold leading-tight text-white sm:text-2xl">
                  {industry.title}
                </h3>

                <p className="mt-3 max-w-[330px] text-sm leading-6 text-white/85">
                  {industry.description}
                </p>

                <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-white">
                  <span>Industry applications</span>
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Industries;
