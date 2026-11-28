import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Building2, Leaf, MapPin, Package, Ship, Snowflake } from 'lucide-react'
import logo from '../assets/logo.png'

const milestones = [
  {
    year: '1984',
    title: 'Foundation',
    category: 'FOUNDATION',
    description: 'Constrochem began its journey as a construction contractor under the brand name ICCO (International Construction Company).',
    icon: Building2,
  },
  {
    year: '1990',
    title: 'Real Estate Development',
    category: 'REAL ESTATE DEVELOPMENT',
    description: 'Constrochem entered real estate development under the brand name Associated Builder.',
    icon: Building2,
  },
  {
    year: '2008',
    title: 'Construction Chemicals',
    category: 'CONSTRUCTION CHEMICALS',
    description: 'Constrochem entered construction chemicals manufacturing for in-house consumption in Gujarat, India.',
    location: 'Gujarat, India',
    icon: Package,
  },
  {
    year: '2016',
    title: 'Agricultural Exports',
    category: 'INTERNATIONAL TRADE',
    description: 'Constrochem entered the export business with perishable goods.',
    icon: Leaf,
  },
  {
    year: '2019',
    title: 'Imports and Fish',
    category: 'IMPORTS AND FISH',
    description: 'Constrochem entered the import business for perishable goods and fish.',
    icon: Ship,
  },
  {
    year: '2022',
    title: 'Diversification and Infrastructure',
    category: 'CAPACITY AND INFRASTRUCTURE',
    description: 'Constrochem began importing specialty and commodity chemicals for various applications. It also started a perishable-goods processing and packing unit with a capacity of 20 MT per day, along with cold storage with a capacity of 200 MT in Nashik, Maharashtra.',
    location: 'Nashik, Maharashtra',
    icon: Snowflake,
  },
]

function CompanyJourney() {
  const [activeIndex, setActiveIndex] = useState(0)
  const reduceMotion = useReducedMotion()
  const active = milestones[activeIndex]
  const ActiveIcon = active.icon
  const chapter = String(activeIndex + 1).padStart(2, '0')
  const total = String(milestones.length).padStart(2, '0')
  const transition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.38, ease: [0.22, 1, 0.36, 1] }

  const selectChapter = (index) => {
    if (index >= 0 && index < milestones.length) setActiveIndex(index)
  }

  return (
    <section
      aria-labelledby="company-journey-title"
      className="overflow-hidden bg-[#F3F8F1] px-5 py-16 text-[#102B3A] sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-[1400px]">
        <header className="mb-9 flex flex-col gap-6 border-b border-[#DCE8D8] pb-8 sm:mb-11 sm:flex-row sm:items-end sm:justify-between sm:pb-10">
          <div>
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#348921]">Our Journey · Since 1984</p>
            <h2 id="company-journey-title" className="text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl">A journey of steady progress</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">Explore the milestones that shaped our business, from our early beginnings to today.</p>
          </div>
          <img src={logo} alt="Constrochem Resource Pvt. Ltd." className="h-auto w-[135px] shrink-0 object-contain sm:w-[165px]" />
        </header>

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#348921]">Select a milestone to explore</p>
          <p className="text-xs font-semibold text-slate-500">{chapter} <span className="px-1 text-slate-300">/</span> {total} chapters</p>
        </div>

        <div className="mb-6 h-1.5 overflow-hidden rounded-full bg-[#DCE8D8]" aria-hidden="true">
          <motion.div className="h-full rounded-full bg-[#348921]" initial={false} animate={{ width: `${((activeIndex + 1) / milestones.length) * 100}%` }} transition={transition} />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-6">
          {milestones.map((item, index) => {
            const selected = index === activeIndex
            const MilestoneIcon = item.icon
            return (
              <motion.button
                key={item.year}
                type="button"
                onClick={() => selectChapter(index)}
                aria-label={`View ${item.year}: ${item.title}`}
                aria-current={selected ? 'step' : undefined}
                aria-pressed={selected}
                whileHover={reduceMotion ? undefined : { y: -3 }}
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                className={`group relative flex min-h-[128px] flex-col items-start justify-between overflow-hidden rounded-xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#348921] sm:min-h-[142px] sm:p-5 ${selected ? 'border-[#348921] bg-[#348921] text-white shadow-[0_12px_28px_rgba(52,137,33,.2)]' : 'border-[#DCE8D8] bg-white text-[#102B3A] hover:border-[#9DC98E] hover:shadow-md'}`}
              >
                <span className="flex w-full items-center justify-between">
                  <span className={`text-[10px] font-bold uppercase tracking-[0.16em] ${selected ? 'text-white/70' : 'text-slate-400'}`}>Chapter {String(index + 1).padStart(2, '0')}</span>
                  <MilestoneIcon size={18} strokeWidth={1.7} className={selected ? 'text-white' : 'text-[#348921]'} aria-hidden="true" />
                </span>
                <span>
                  <span className={`block text-2xl font-semibold tracking-[-0.045em] sm:text-[27px] ${selected ? 'text-white' : 'text-[#348921]'}`}>{item.year}</span>
                  <span className={`mt-1 block text-xs font-semibold leading-snug ${selected ? 'text-white' : 'text-slate-700'}`}>{item.title}</span>
                </span>
                {selected && <motion.span layoutId="journey-active-marker" className="absolute inset-x-0 bottom-0 h-1 bg-[#B9E6A8]" />}
              </motion.button>
            )
          })}
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl bg-[#102B3A] text-white shadow-[0_22px_55px_rgba(16,43,58,.16)]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={active.year}
              aria-live="polite"
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
              transition={transition}
              className="grid gap-7 p-6 sm:p-8 lg:grid-cols-[.75fr_1.6fr] lg:items-center lg:gap-12 lg:p-12"
            >
              <div className="relative border-b border-white/15 pb-6 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#B9E6A8]">Chapter {chapter} · {active.category}</p>
                <p className="mt-3 text-6xl font-semibold leading-none tracking-[-0.07em] text-white sm:text-7xl lg:text-[96px]">
                  {active.year}
                </p>
                <p className="mt-3 text-xs font-medium text-white/55">A defining moment in our story</p>
              </div>

              <div className="max-w-3xl">
                <div className="mb-3 flex items-center gap-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#348921] text-white">
                    <ActiveIcon size={21} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <h3 className="text-xl font-semibold leading-snug tracking-[-0.02em] text-white sm:text-2xl">
                    {active.title}
                  </h3>
                </div>

                <div className="mb-5 h-[2px] w-14 bg-[#B9E6A8]" />
                <p className="max-w-2xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
                  {active.description}
                </p>

                {active.location && (
                  <p className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-white/65 sm:text-sm">
                    <MapPin size={15} className="text-[#B9E6A8]" aria-hidden="true" />
                    {active.location}
                  </p>
                )}
              </div>
            </motion.article>
          </AnimatePresence>

          <div className="flex items-center justify-between gap-4 border-t border-white/15 px-4 py-3 sm:px-7">
            <button
              type="button"
              onClick={() => selectChapter(activeIndex - 1)}
              disabled={activeIndex === 0}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9E6A8] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Previous
            </button>

            <span className="text-xs font-medium tabular-nums tracking-[0.12em] text-white/50" aria-label={`Chapter ${chapter} of ${total}`}>{active.year} · {chapter} / {total}</span>

            <button
              type="button"
              onClick={() => selectChapter(activeIndex + 1)}
              disabled={activeIndex === milestones.length - 1}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9E6A8] disabled:cursor-not-allowed disabled:opacity-35"
            >
              Next
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CompanyJourney
