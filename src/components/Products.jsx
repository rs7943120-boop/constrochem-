
import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { siteUrl } from '../siteUrl'

import fineOrganicsLogo from '../assets/fine-organics-logo.png'
import micronizedWaxHomeImage from '../assets/home indusries/White Flakes on Black Texture.png'
import micronizedWaxesCatalogueImage from '../assets/home indusries/Conical White Powder Mound on Black Texture.png'
import additivesPigmentsImage from '../assets/home product/Additives, Pigments & Silica.png'
import uvMonomersImage from '../assets/home product/UV-Monomers and Photoinitiators.png'
import plasticizerImage from '../assets/home product/ATBC Plasticizer in a Clean Studio Setup.png'
import resinHardenerImage from '../assets/home product/Industrial Chemistry Lab with Pouring Resins.png'
import resinOtherImage from '../assets/home product/Resin & Other.png'
import surfactantsImage from '../assets/home product/Surfactants and Chemical Intermediates Bottles.png'
import relianceIndustriesLogo from '../assets/reliance-industries-logo.png'
import specialtyResinImage from '../assets/home indusries/Specialty Resin.png'
import hydrocarbonResinImage from '../assets/home indusries/Hydrocarbon Resin C9-C5.png'
import pigmentsReferenceImage from '../assets/home indusries/Pigments reference.png'
import bhtReferenceImage from '../assets/home indusries/BHT.png'

import {
  ArrowRight,
  X,
  Search,
  FlaskConical,
  PaintBucket,
  Shapes,
  Sparkles,
  Boxes,
  CheckCircle2,
} from 'lucide-react'

const catalogueCategories = [
  {
    id: 'fine-organics', title: 'Fine Organics',
    description: 'A range of waxes and specialty additives from Fine Organics.',
    image: fineOrganicsLogo, imageFit: 'contain', alt: 'Fine Organics logo', Icon: Sparkles,
    items: ['Finawax VL', 'Finawax E', 'Finawax ER', 'Finawax E Atomised', 'Finawax O', 'Finawax S', 'Finawax AB-200', 'Finalux G-101', 'Finalux G-108', 'FinaSperse 24K', 'FinaSperse 17K', 'FinaSperse 28K'],
  },
  {
    id: 'micronized-waxes', title: 'Micronized Waxes',
    description: 'Very fine wax powders used as ingredients in manufactured products.',
    image: micronizedWaxesCatalogueImage, alt: 'Micronized wax powder mound on a black background', Icon: Boxes,
    items: ['Micronized Polyethylene Wax', 'Micronized Fischer-Tropsch Wax', 'Micronized Amide Wax', 'Micronized PTFE Wax', 'Micronized Carnauba Wax', 'Micronized PE-PTFE Wax'],
  },
  {
    id: 'resins-rosin', title: 'Resins & Rosin',
    description: 'Materials used in products such as coatings, inks, adhesives and plastics.',
    image: hydrocarbonResinImage, alt: 'Hydrocarbon resin C9-C5 granules', Icon: Shapes,
    items: ['Chlorinated Polypropylene (CPP)', 'Vinyl Resin (MP-45)', 'Thermoplastic Acrylic Resin', 'C5 Hydrocarbon Resin', 'C9 Hydrocarbon Resin', 'Gum Rosin', 'Ethylene Vinyl Acetate (EVA)'],
  },
  {
    id: 'epoxy-resins-curing-agents', title: 'Epoxy Resins & Hardener',
    description: 'Resins and hardeners that combine to make strong coatings, adhesives and molded parts.',
    image: resinHardenerImage, alt: 'Industrial resin and curing agent laboratory equipment', Icon: FlaskConical,
    items: ['Solid Epoxy Resin', 'Liquid Epoxy Resin', 'Polyether Amine', 'IPDA', 'AEP'],
  },
  {
    id: 'uv-monomers', title: 'UV Monomers',
    description: 'Reactive ingredients used in UV-curable inks, coatings and adhesives.',
    image: uvMonomersImage, imageFit: 'contain', alt: 'UV monomers', Icon: Sparkles,
    items: ['TMPTA', 'TPGDA', 'HDDA', 'GPTA'],
  },
  {
    id: 'photoinitiators', title: 'Photoinitiators',
    description: 'Ingredients that initiate curing when exposed to UV light.',
    image: uvMonomersImage, imageFit: 'contain', alt: 'Photoinitiators', Icon: Sparkles,
    items: ['184', '173', 'BP', 'PBZ', '369', 'DETX', 'And others'],
  },
  {
    id: 'pigments', title: 'Pigments',
    description: 'Materials that add colour, whiteness or coverage to products such as paint and plastics.',
    image: pigmentsReferenceImage, alt: 'Pigments reference sample', Icon: PaintBucket,
    items: ['Titanium Dioxide (TiO2)', 'Aluminium Pigment Paste'],
  },
  {
    id: 'antioxidants', title: 'Antioxidants',
    description: 'Ingredients that help protect materials from damage caused by heat or oxygen. Suitable grade depends on the use.',
    image: bhtReferenceImage,
    alt: 'BHT reference sample', Icon: FlaskConical,
    items: ['BHT', 'Technical / Industrial Grade', 'Crystalline / Food & Feed Grade (where applicable)'],
  },
  {
    id: 'plasticizers', title: 'Plasticizers',
    description: 'Ingredients that can help make certain plastics softer and more flexible.',
    image: plasticizerImage, imageFit: 'contain', alt: 'ATBC plasticizer in a clean studio setup', Icon: Shapes,
    items: ['ATBC (Acetyl Tributyl Citrate)'],
  },
  {
    id: 'surfactants-chemical-intermediates', title: 'Surfactants & Chemical Intermediates',
    description: 'Ingredients used in cleaning and manufacturing, including materials that help oil and water mix.',
    image: surfactantsImage, alt: 'Surfactants and chemical intermediates bottles', Icon: FlaskConical,
    items: ['Nonylphenol', 'NPE 9.5 Mole', 'DIPA'],
  },
  {
    id: 'reliance-industries', title: 'Reliance Industries',
    description: 'Raw materials from Reliance Industries, including 1-hexene and 1-octene.',
    image: relianceIndustriesLogo, imageFit: 'contain', alt: 'Reliance Industries logo', Icon: Boxes,
    items: ['1-HEXENE', '1-OCTENE'],
  },
  {
    id: 'other-specialty-chemicals', title: 'Other Specialty Chemicals',
    description: 'Specialty ingredients for manufacturing. Tell us what you make and our team can help check suitability.',
    image: null, alt: '', Icon: Shapes,
    items: ['Silane Coupling Agents', 'MHEC', 'RDP'],
  },
]

const homeCategories = catalogueCategories.map(({ id, title, description, image, imageFit, alt, Icon }) => ({
  id,
  targetId: id,
  title,
  description,
  image,
  imageFit,
  alt,
  Icon,
}))
function Products({ catalogue = false }) {
  const [search, setSearch] = useState(() => {
    if (!catalogue || typeof window === 'undefined') return ''
    return new URLSearchParams(window.location.search).get('search') || ''
  })
  const [activeCategoryId, setActiveCategoryId] = useState(() => {
    if (!catalogue || typeof window === 'undefined') return null
    return window.location.hash.slice(1) || null
  })
  const reduceMotion = useReducedMotion()
  const categories = catalogue ? catalogueCategories : homeCategories
  const activeCategory = catalogueCategories.find(({ id }) => id === activeCategoryId)

  useEffect(() => {
    if (!activeCategory) return undefined

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setActiveCategoryId(null)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [activeCategory])

  const filteredCategories = categories.filter((category) =>
    `${category.title} ${category.description} ${(category.items || []).join(' ')}`
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  )


  // Sequential slide animation for the section heading.
  const headingVariants = {
    hidden: {
      opacity: 0,
      x: reduceMotion ? 0 : -35,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.7,
        ease: 'easeOut',
      },
    },
  }

  // Product cards slide in one after another.
  const cardVariants = {
    hidden: {
      opacity: 0,
      x: reduceMotion ? 0 : -30,
      y: reduceMotion ? 0 : 10,
    },
    visible: (index) => ({
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.6,
        delay: reduceMotion ? 0 : index * 0.1,
        ease: 'easeOut',
      },
    }),
  }

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="relative isolate overflow-hidden bg-gradient-to-br from-[#EDF7E8] via-white to-[#F4F7E8] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      {/* Soft green background effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-10 -z-10 h-80 w-80 rounded-full bg-[#B8DDAA]/40 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-[420px] -z-10 h-96 w-96 rounded-full bg-[#DCEBCB]/60 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 -z-10 h-72 w-72 rounded-full bg-[#D8EACB]/40 blur-3xl"
      />

      <div className="mx-auto max-w-7xl">
        {/* Animated section heading */}
        <motion.div
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-6 lg:grid-cols-[1fr_0.75fr] lg:items-end"
        >
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#348921]" />

              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#348921]">
                Our Products
              </span>
            </div>

            <h2
              id="products-heading"
              className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-[#102B3A] sm:text-4xl lg:text-5xl"
            >
              Materials for
              <span className="text-[#348921]">
                {' '}Manufacturing.
              </span>
            </h2>
          </div>

          <div>
            <p className="text-sm leading-7 text-gray-600 sm:text-base">
              Browse materials used by manufacturers. Search by category or product name,
              then open a card to see what is available.
            </p>

            <div className="mt-4 flex items-center gap-2 text-sm font-medium text-[#102B3A]">
              <CheckCircle2
                size={17}
                className="shrink-0 text-[#348921]"
              />
              Quality-focused sourcing and product support
            </div>
          </div>
        </motion.div>

        {/* Search bar */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-10 flex flex-col gap-4 rounded-2xl border border-[#DCE8D5] bg-white/80 p-4 shadow-sm backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between sm:p-5"
        >
          <div>
            <h3 className="font-semibold text-[#102B3A]">
              Explore Our Categories
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Browse by material type, or search for a product name. Open a card to see its product list.
            </p>
          </div>

          <label className="flex min-h-11 items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 transition-colors focus-within:border-[#348921] sm:w-72">
            <Search
              size={17}
              className="shrink-0 text-gray-400"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search categories or product names..."
              aria-label="Search categories and product names"
              className="w-full bg-transparent text-sm text-[#102B3A] outline-none placeholder:text-gray-400"
            />
          </label>
        </motion.div>

        {/* Category count */}
        <div
          className="mb-5 mt-7 flex items-center justify-between gap-3"
          aria-live="polite"
        >
          <p className="text-sm text-gray-600">
            Showing{' '}
            <span className="font-semibold text-[#102B3A]">
              {filteredCategories.length}
            </span>{' '}
            {filteredCategories.length === 1 ? 'category' : 'categories'}
          </p>

          <span className="text-xs font-semibold text-[#348921]">
            Industrial Solutions
          </span>
        </div>

        {/* Animated product cards */}
        <motion.div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          initial={false}
          animate="visible"
        >
          {filteredCategories.map(
            ({ id, targetId, title, description, image, imageFit, alt, Icon, items }, index) => (
              <motion.article
                key={id}
                id={id}
                custom={index}
                variants={cardVariants}
                whileHover={reduceMotion ? undefined : { y: -5 }}
                onClick={catalogue ? (event) => {
                  if (!event.target.closest('a, button')) setActiveCategoryId(id)
                } : undefined}
                onKeyDown={catalogue ? (event) => {
                  if (event.target === event.currentTarget && (event.key === 'Enter' || event.key === ' ')) {
                    event.preventDefault()
                    setActiveCategoryId(id)
                  }
                } : undefined}
                tabIndex={catalogue ? 0 : undefined}
                aria-label={catalogue ? `Open ${title} category details` : undefined}
                className={`group scroll-mt-28 flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white bg-white shadow-[0_8px_30px_rgba(16,43,58,0.07)] transition-[border-color,box-shadow] duration-300 hover:border-[#C8E0BD] hover:shadow-xl hover:shadow-[#348921]/10 ${catalogue ? 'cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#348921]' : ''}`}
              >
                {/* Product image */}
                <a
                  href={catalogue ? `#${id}` : siteUrl(`/products#${targetId || id}`)}
                  onClick={catalogue ? (event) => { event.preventDefault(); setActiveCategoryId(id) } : undefined}
                  aria-label={`View ${title} ${catalogue ? 'details' : 'category'}`}
                  className={`relative block aspect-[5/3] overflow-hidden ${imageFit === 'contain' ? 'bg-white' : 'bg-[#F1F8ED]'} focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#348921]`}
                >
                  {image ? (
                    <img src={image} alt={alt} loading="lazy" className={`h-full w-full ${imageFit === 'contain' ? 'object-contain' : 'object-cover'} transition-transform duration-500 ${id === 'fine-organics' ? 'p-2' : 'group-hover:scale-105'}`} />
                  ) : (
                    <div aria-hidden="true" className="h-full w-full bg-white" />
                  )}

                  {image && <div className="absolute inset-0 bg-gradient-to-t from-[#102B3A]/35 via-transparent to-transparent" />}

                  <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#348921] shadow-md">
                    <Icon size={22} strokeWidth={1.8} />
                  </span>

                  <span className="absolute bottom-4 left-4 rounded-full border border-white/40 bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#102B3A] backdrop-blur-sm">
                    {catalogue ? 'View category' : 'Explore category'}
                  </span>
                </a>

                {/* Product details */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="text-xl font-bold leading-snug text-[#102B3A]">
                    <a
                      href={catalogue ? `#${id}` : siteUrl(`/products#${targetId || id}`)}
                      onClick={catalogue ? (event) => { event.preventDefault(); setActiveCategoryId(id) } : undefined}
                      className="rounded-sm transition-colors hover:text-[#348921] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#348921]"
                    >
                      {title}
                    </a>
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-6 text-gray-600">
                    {description}
                  </p>

                  {catalogue && (
                    <div className="mt-4">
                      <button type="button" onClick={() => setActiveCategoryId(id)} className="rounded-sm text-sm font-semibold text-[#348921] underline decoration-[#348921]/30 underline-offset-4 hover:decoration-[#348921] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#348921]">
                        View category details
                      </button>
                    </div>
                  )}

                  <a
                    href={siteUrl('/contact#contact-form')}
                    className="mt-6 inline-flex min-h-11 items-center justify-between gap-3 border-t border-gray-100 pt-4 text-sm font-semibold text-[#348921] transition-colors hover:text-[#286E1B]"
                    aria-label={`Enquire about ${title}`}
                  >
                    Ask about this category

                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EDF7E8] transition-all duration-200 group-hover:bg-[#348921] group-hover:text-white">
                      <ArrowRight size={17} />
                    </span>
                  </a>
                </div>
              </motion.article>
            )
          )}
        </motion.div>

        {catalogue && activeCategory && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6" role="presentation">
            <button type="button" aria-label="Close category details" onClick={() => setActiveCategoryId(null)} className="absolute inset-0 bg-[#102B3A]/65 backdrop-blur-sm" />
            <motion.section
              role="dialog"
              aria-modal="true"
              aria-labelledby="category-dialog-title"
              initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.2 }}
              className="relative z-10 flex max-h-[calc(100dvh-1.5rem)] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl sm:max-h-[calc(100dvh-3rem)]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-5 py-5 sm:px-7">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#348921]">Product Category</p>
                  <h2 id="category-dialog-title" className="mt-1 text-2xl font-semibold tracking-tight text-[#102B3A] sm:text-3xl">{activeCategory.title}</h2>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{activeCategory.description}</p>
                </div>
                <button type="button" aria-label="Close category details" onClick={() => setActiveCategoryId(null)} className="grid size-10 shrink-0 place-items-center rounded-full border border-slate-200 text-slate-600 transition hover:bg-slate-50 hover:text-[#102B3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#348921]"><X size={19} /></button>
              </div>
              <div className="overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
                <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#102B3A]"><span className="grid size-8 place-items-center rounded-lg bg-[#EDF7E8] text-[#348921]"><activeCategory.Icon size={17} /></span>Products in this category</div>
                {activeCategory.items?.length ? (
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {activeCategory.items.map((item) => <li key={item} className="flex min-h-11 items-center gap-3 rounded-lg border border-slate-100 bg-slate-50 px-3 py-2.5 text-sm text-slate-700"><span className="size-1.5 shrink-0 rounded-full bg-[#348921]" />{item}</li>)}
                  </ul>
                ) : <p className="rounded-lg bg-slate-50 px-4 py-3 text-sm text-slate-600">Contact our team for details about this category.</p>}
              </div>
              <div className="border-t border-slate-100 bg-white px-5 py-4 sm:px-7">
                <a href={siteUrl('/contact#contact-form')} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#348921] px-5 text-sm font-semibold text-white transition hover:bg-[#286E1B]">Ask about {activeCategory.title}<ArrowRight size={16} /></a>
              </div>
            </motion.section>
          </div>
        )}

        {/* No search results */}
        {filteredCategories.length === 0 && (
          <div className="rounded-2xl border border-[#DCE8D5] bg-white/90 py-16 text-center">
            <Search
              size={28}
              className="mx-auto mb-3 text-gray-400"
            />

            <h3 className="text-lg font-semibold text-[#102B3A]">
              No categories found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Try searching for wax, resin, additives, organics or Reliance.
            </p>

            <button
              type="button"
              onClick={() => setSearch('')}
              className="mt-5 text-sm font-semibold text-[#348921] hover:underline"
            >
              Clear search
            </button>
          </div>
        )}

        {/* Bottom enquiry banner */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="relative mt-12 overflow-hidden rounded-2xl bg-[#102B3A] p-6 sm:p-8 lg:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-24 h-64 w-64 rounded-full bg-[#348921]/30 blur-3xl"
          />

          <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#8FD17E]">
                Product Enquiries
              </p>

              <h3 className="text-xl font-semibold text-white sm:text-2xl">
                Looking for a specific material?
              </h3>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
                Tell us what you need. Our team can help confirm product details,
                availability and whether a material may suit your application.
              </p>
            </div>

            <a
              href={siteUrl('/contact#contact-form')}
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#348921] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#286E1B]"
            >
              Contact Our Team
              <ArrowRight size={17} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Products
