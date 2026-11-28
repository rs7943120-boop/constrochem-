import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle2,
  Globe2,
} from 'lucide-react'

import heroImage from '../assets/hero imged.png'

const facilityImage =
  'https://images.unsplash.com/photo-1769778674824-e69f58d7c55d?auto=format&fit=crop&w=2400&q=85'

const industries = [
  'Printing Inks',
  'Paints & Coatings',
  'Adhesives',
  'Plastics & Polymers',
  'Lubricants',
  'Pharmaceuticals',
  'Construction Chemicals',
  'Personal Care',
  'Cosmetics',
  'Food Industry',
]

const headingReveal = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

const cardList = {
  hidden: {},
  show: {
    transition: {
      delayChildren: 0.12,
      staggerChildren: 0.1,
    },
  },
}

const cardReveal = {
  hidden: {
    opacity: 0,
    y: 22,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

function WhyChooseUs() {
  const reduceMotion = useReducedMotion()
  const initialState = reduceMotion ? false : 'hidden'

  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-heading"
      className="relative isolate overflow-hidden bg-[#F5F8F4]"
    >
      {/* Hero background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage: `url("${facilityImage}"), url("${heroImage}")`,
        }}
      />

      {/* Brand overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[#102B3A]/90"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-br from-[#348921]/45 via-transparent to-[#071B27]/70"
      />

      {/* Company introduction */}
      <div className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            {/* Left content */}
            <motion.div
              variants={headingReveal}
              initial={initialState}
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55 }}
                className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm"
              >
                <motion.span
                  className="h-2 w-2 rounded-full bg-[#8DDB70]"
                  animate={
                    reduceMotion
                      ? undefined
                      : { scale: [1, 1.25, 1], opacity: [1, 0.7, 1] }
                  }
                  transition={
                    reduceMotion
                      ? undefined
                      : { duration: 2, repeat: Infinity, ease: 'easeInOut' }
                  }
                />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white sm:text-[11px]">
                  About Constrochem
                </span>
              </motion.div>

              <motion.h2
                id="why-choose-heading"
                initial={reduceMotion ? false : { opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="max-w-[700px] text-3xl font-semibold leading-[1.12] tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl xl:text-6xl"
              >
                Your Trusted Partner in{' '}
                <motion.span
                  className="inline-block text-[#A8D991]"
                  initial={reduceMotion ? false : { opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.25 }}
                >
                  Chemical Solutions
                </motion.span>
              </motion.h2>

              <motion.p
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.65, delay: 0.15 }}
                className="mt-6 max-w-[650px] text-sm leading-7 text-white/85 sm:text-base sm:leading-8"
              >
                Constrochem Resource Pvt. Ltd. sources, imports and supplies
                speciality and commodity chemicals to business customers
                across India. We coordinate procurement and distribution based
                on product requirements and availability.
              </motion.p>

              <motion.p
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.65, delay: 0.3 }}
                className="mt-4 max-w-[650px] text-sm leading-7 text-white/75 sm:text-base sm:leading-8"
              >
                We are a trusted distribution partner for specialty and
                semi-specialty chemicals, supporting customers across diverse
                industries with a focus on dependable service and long-term
                business relationships.
              </motion.p>

              {/* Company highlights */}
              <motion.div
                variants={cardList}
                initial={initialState}
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="mt-8 grid grid-cols-2 gap-4 sm:gap-5"
              >
                <motion.div
                  variants={cardReveal}
                  whileHover={reduceMotion ? undefined : { y: -4 }}
                  className="rounded-xl border border-white/15 bg-white/[0.07] p-4 backdrop-blur-sm transition-colors duration-300 hover:border-[#A8D991]/40 sm:p-5"
                >
                  <Globe2
                    size={23}
                    strokeWidth={1.7}
                    className="mb-3 text-[#A8D991]"
                  />
                  <p className="text-sm font-semibold text-white sm:text-base">
                    Global Sourcing
                  </p>
                  <p className="mt-1 text-xs leading-5 text-white/65 sm:text-sm">
                    Distribution-focused relationships
                  </p>
                </motion.div>

                <motion.div
                  variants={cardReveal}
                  whileHover={reduceMotion ? undefined : { y: -4 }}
                  className="rounded-xl border border-white/15 bg-white/[0.07] p-4 backdrop-blur-sm transition-colors duration-300 hover:border-[#A8D991]/40 sm:p-5"
                >
                  <CheckCircle2
                    size={23}
                    strokeWidth={1.7}
                    className="mb-3 text-[#A8D991]"
                  />
                  <p className="text-sm font-semibold text-white sm:text-base">
                    Long-Term Trust
                  </p>
                  <p className="mt-1 text-xs leading-5 text-white/65 sm:text-sm">
                    Reliability and transparency
                  </p>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Right content: industry expertise */}
            <motion.div
              variants={headingReveal}
              initial={initialState}
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.12 }}
              className="rounded-2xl border border-white/15 bg-white/[0.08] p-6 backdrop-blur-md sm:p-8 lg:mt-5"
            >
              <motion.p
                initial={reduceMotion ? false : { opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#A8D991] sm:text-[11px]"
              >
                Our Industry Expertise
              </motion.p>

              <motion.h3
                initial={reduceMotion ? false : { opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mt-3 text-2xl font-semibold leading-tight text-white sm:text-3xl"
              >
                Supporting Diverse Industries
              </motion.h3>

              <motion.p
                initial={reduceMotion ? false : { opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-3 text-sm leading-6 text-white/75 sm:leading-7"
              >
                Our chemical distribution expertise covers multiple sectors
                and their varied application requirements.
              </motion.p>

              <div className="mt-6 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
                {industries.map((industry, index) => (
                  <motion.div
                    key={industry}
                    initial={
                      reduceMotion ? false : { opacity: 0, x: -10 }
                    }
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: reduceMotion ? 0 : index * 0.06,
                    }}
                    viewport={{ once: true, amount: 0.2 }}
                    whileHover={reduceMotion ? undefined : { x: 4 }}
                    className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-[#102B3A]/45 px-3 py-3 transition-colors duration-200 hover:border-[#A8D991]/40 hover:bg-white/[0.08]"
                  >
                    <CheckCircle2
                      size={16}
                      strokeWidth={1.8}
                      className="shrink-0 text-[#A8D991]"
                    />
                    <span className="text-xs font-medium leading-5 text-white/90 sm:text-sm">
                      {industry}
                    </span>
                  </motion.div>
                ))}
              </div>

              <motion.p
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-6 border-t border-white/15 pt-5 text-sm leading-6 text-white/75"
              >
                Our approach emphasizes responsive communication,
                quality-conscious sourcing and supply coordination.
              </motion.p>

              <motion.a
                href="#contact"
                whileHover={reduceMotion ? undefined : { x: 5 }}
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#B8E5A6] transition-colors hover:text-white focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Discuss Your Requirements
                <motion.span
                  animate={
                    reduceMotion ? undefined : { x: [0, 4, 0] }
                  }
                  transition={
                    reduceMotion
                      ? undefined
                      : {
                          duration: 1.5,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }
                  }
                  className="inline-flex"
                >
                  <ArrowRight size={17} />
                </motion.span>
              </motion.a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Why choose us benefits */}

    </section>
  )
}

export default WhyChooseUs
