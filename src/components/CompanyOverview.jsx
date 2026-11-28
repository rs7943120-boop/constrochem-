import {
  ArrowRight,
  ArrowUpRight,
  Globe2,
  Handshake,
  PackageCheck,
  UsersRound,
} from 'lucide-react'

import { Reveal, StaggerGroup, StaggerItem } from './AboutMotion'
import logo from '../assets/logo.png'

const stats = [
  { value: 'Global', label: 'Chemical Sourcing', Icon: Globe2 },
  { value: 'Speciality', label: '& Commodity Chemicals', Icon: PackageCheck },
  { value: 'Bulk', label: 'Supply Enquiries', Icon: UsersRound },
  { value: 'Pan-India', label: 'Distribution Coordination', Icon: Handshake },
]

function CompanyOverview() {
  return (
    <section
      id="about-content"
      className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      {/* Soft background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-[#edf6e9]/60 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1320px]">

        {/* Main company introduction */}
        <div className="grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">

          {/* Left: Text content */}
          <Reveal direction="left" className="relative">

            <p className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-[#348921] sm:text-xs">
              <span className="h-px w-9 bg-[#348921]" />
              Our Company
            </p>

            <h2 className="max-w-[580px] text-4xl font-medium leading-[1.12] tracking-[-0.045em] text-[#202c23] sm:text-5xl lg:text-[58px]">
              Chemistry built on
              <span className="block mt-1 font-semibold text-[#348921]">
                trust and expertise.
              </span>
            </h2>

            <p className="mt-7 max-w-[560px] text-sm leading-7 text-[#647066] sm:text-base sm:leading-8">
              Constrochem Resource Pvt. Ltd. is a chemical sourcing, importing
              and distribution company connecting global suppliers with
              businesses across India.
            </p>

            <p className="mt-4 max-w-[560px] text-sm leading-7 text-[#647066] sm:text-base sm:leading-8">
              Our portfolio includes speciality and commodity chemicals for
              industrial and commercial applications. From sourcing and
              import coordination to domestic distribution, we simplify
              procurement through responsive service and dependable supply
              arrangements.
            </p>

            {/* Minimal product link */}
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="/products"
                className="group inline-flex min-h-[52px] items-center gap-3 rounded-md bg-[#348921] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(52,137,33,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#286d1b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#348921] focus-visible:ring-offset-2"
              >
                Explore Our Products
                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#344a37] transition-colors hover:text-[#348921]"
              >
                Get in Touch
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>

            {/* Brand statement */}
            <div className="mt-10 flex max-w-[500px] items-start gap-4 border-t border-[#e6ece4] pt-6">
              <span className="mt-1 h-9 w-[3px] shrink-0 rounded-full bg-[#348921]" />
              <p className="text-sm leading-7 text-[#687469]">
                Focused on dependable supply, lasting partnerships and
                quality-driven industrial solutions.
              </p>
            </div>
          </Reveal>

          {/* Right: Constrochem brand image */}
          <Reveal direction="right" className="relative">

            <div className="group relative ml-auto w-full max-w-[650px]">

              {/* Decorative offset border */}
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 h-1/3 w-1/3 border-b border-r border-[#348921]/40 sm:-bottom-4 sm:-right-4"
              />

              <div className="relative flex aspect-[4/3.5] items-center justify-center overflow-hidden rounded-[3px] border border-[#e6ece4] bg-white sm:aspect-[5/4]">
                <img
                  src={logo}
                  alt="Constrochem Resource Pvt. Ltd. - Adding Values"
                  loading="lazy"
                  className="h-full w-full object-contain p-5 transition-transform duration-500 ease-out group-hover:scale-[1.025] sm:p-10"
                />
              </div>

            </div>
          </Reveal>
        </div>

        {/* Company statistics */}
        <div className="mt-20 border-y border-[#e5ebe2] sm:mt-24">

          <div className="flex flex-col gap-2 py-7 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#348921]">
                Our Reach
              </p>
              <h3 className="mt-2 text-2xl font-medium tracking-tight text-[#202c23] sm:text-3xl">
                Building connections that matter.
              </h3>
            </div>

            <p className="max-w-[400px] text-sm leading-6 text-[#758076]">
              Connecting products, businesses and industries through
              dependable chemical distribution.
            </p>
          </div>

          <StaggerGroup className="grid grid-cols-2 border-t border-[#e5ebe2] sm:grid-cols-4">

            {stats.map(({ value, label, Icon }, index) => (
              <StaggerItem
                key={label}
                className={`group flex flex-col items-start px-4 py-7 transition-colors duration-300 hover:bg-[#f7faf5] sm:px-6 sm:py-9 ${
                  index % 2 === 0 ? 'border-r border-[#e5ebe2] sm:border-r-0' : ''
                } ${
                  index < 2 ? 'border-b border-[#e5ebe2] sm:border-b-0' : ''
                } ${
                  index !== 3 ? 'sm:border-r sm:border-[#e5ebe2]' : ''
                }`}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#edf6e9] transition-transform duration-300 group-hover:-translate-y-1">
                  <Icon
                    size={20}
                    strokeWidth={1.7}
                    className="text-[#348921]"
                    aria-hidden="true"
                  />
                </div>

                <span className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-[#203126] sm:text-4xl">
                  {value}
                </span>

                <span className="mt-2 text-xs font-medium text-[#687469] sm:text-sm">
                  {label}
                </span>
              </StaggerItem>
            ))}

          </StaggerGroup>
        </div>
      </div>
    </section>
  )
}

export default CompanyOverview;
