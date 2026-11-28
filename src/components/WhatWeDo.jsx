import { Anchor, Boxes, Globe2, PackageCheck, Truck, Network } from 'lucide-react'

const services = [
  { title: 'Chemical Importing', description: 'Import coordination for speciality and commodity chemicals according to product and market requirements.', Icon: Anchor },
  { title: 'Global Chemical Sourcing', description: 'Sourcing support based on customer requirements, product specifications and supply needs.', Icon: Globe2 },
  { title: 'Chemical Distribution', description: 'Domestic distribution coordination for business customers across India.', Icon: Truck },
  { title: 'Bulk Chemical Supply', description: 'Bulk procurement and supply enquiries, subject to product availability and commercial terms.', Icon: Boxes },
  { title: 'Speciality & Commodity Chemicals', description: 'A listed portfolio of chemicals for industrial and commercial applications.', Icon: PackageCheck },
  { title: 'Supply Chain Coordination', description: 'Coordination across procurement, import-related processes and domestic transportation.', Icon: Network },
]

function WhatWeDo() {
  return (
    <section aria-labelledby="what-we-do-heading" className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-[1280px]">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.24em] text-[#348921]">Chemical Import & Supply Solutions</p>
          <h2 id="what-we-do-heading" className="text-3xl font-semibold leading-tight tracking-[-0.04em] text-[#102B3A] sm:text-4xl lg:text-5xl">What We Do</h2>
          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">We connect chemical sourcing with business procurement through import coordination, supply and distribution support.</p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, description, Icon }) => (
            <article key={title} className="rounded-2xl border border-emerald-100 bg-[#F7FAF8] p-6 sm:p-7">
              <span className="flex size-11 items-center justify-center rounded-full bg-white text-[#348921] shadow-sm"><Icon size={21} strokeWidth={1.7} /></span>
              <h3 className="mt-5 text-lg font-semibold text-[#102B3A]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhatWeDo
