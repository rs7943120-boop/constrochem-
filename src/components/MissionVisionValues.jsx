import {
  Compass,
  HeartHandshake,
  FlaskConical,
  ArrowUpRight,
  Check,
} from 'lucide-react'

import { Reveal, StaggerGroup, StaggerItem } from './AboutMotion'
import labImage from '../assets/hero imged.png'

const cards = [
  {
    number: '01',
    title: 'Our Mission',
    description:
      'To provide high-quality chemical products and reliable solutions that empower industries to innovate, perform and grow with confidence.',
    Icon: Compass,
  },
  {
    number: '02',
    title: 'Our Vision',
    description:
      'To become a globally trusted partner in chemical distribution, recognized for quality, integrity, lasting relationships and sustainable growth.',
    Icon: FlaskConical,
  },
  {
    number: '03',
    title: 'Our Values',
    values: [
      'Quality & Reliability',
      'Customer Focus',
      'Innovation',
      'Integrity',
      'Sustainability',
    ],
    Icon: HeartHandshake,
  },
]

function MissionVisionValues() {
  return (
    <section
      id="mission-vision"
      className="relative overflow-hidden bg-[#f8faf7] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      {/* Soft background detail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[400px] w-[400px] rounded-full bg-[#e8f3e2]/60 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1320px]">

        {/* Section heading */}
        <Reveal direction="up" className="mb-12 max-w-[760px] sm:mb-16">
          <p className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-[#348921] sm:text-xs">
            <span className="h-px w-9 bg-[#348921]" />
            What Guides Us
          </p>

          <h2 className="text-4xl font-medium leading-[1.12] tracking-[-0.045em] text-[#202c23] sm:text-5xl lg:text-[60px]">
            Our purpose.
            <span className="block font-semibold text-[#348921]">
              Our principles.
            </span>
          </h2>

          <p className="mt-5 max-w-[600px] text-sm leading-7 text-[#687469] sm:text-base sm:leading-8">
            The principles that shape how we serve our customers, build
            partnerships and support the evolving needs of the chemical
            industry.
          </p>
        </Reveal>

        {/* Image and statement */}
        <div className="grid items-stretch gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 xl:gap-20">

          <Reveal direction="left" className="relative">
            <div className="group relative h-full min-h-[330px] overflow-hidden rounded-[4px] bg-[#e8eee5] sm:min-h-[440px] lg:min-h-[540px]">

              <img
                src={labImage}
                alt="Scientific laboratory representing Constrochem's commitment to quality and innovation"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035]"
              />

              {/* Subtle caption gradient */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#122b19]/75 via-transparent to-white/5"
              />

              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-9 lg:p-10">
                <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.23em] text-[#d5efc9] sm:text-xs">
                  <span className="h-px w-7 bg-[#a9df95]" />
                  The Constrochem Philosophy
                </p>

                <h3 className="mt-4 max-w-[440px] text-2xl font-medium leading-snug tracking-tight text-white sm:text-3xl lg:text-4xl">
                  Building trust through chemistry.
                </h3>

                <p className="mt-3 max-w-[390px] text-sm leading-6 text-white/80">
                  A commitment to dependable solutions, meaningful
                  partnerships and continuous improvement.
                </p>
              </div>

              {/* Small corner accent */}
              <div
                aria-hidden="true"
                className="absolute right-0 top-0 h-16 w-16 border-r-2 border-t-2 border-white/60"
              />
            </div>
          </Reveal>

          {/* Mission, vision and values */}
          <div className="flex flex-col justify-center">

            <StaggerGroup className="divide-y divide-[#e4eae1] border-y border-[#e4eae1]">

              {cards.map(({ number, title, description, values, Icon }) => (
                <StaggerItem
                  key={title}
                  className="group py-7 sm:py-8"
                >
                  <div className="flex items-start gap-4 sm:gap-6">

                    {/* Icon */}
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#348921]/15 bg-white text-[#348921] transition-all duration-300 group-hover:border-[#348921]/30 group-hover:bg-[#edf6e9] sm:h-14 sm:w-14">
                      <Icon size={23} strokeWidth={1.6} />
                    </div>

                    <div className="min-w-0 flex-1">

                      <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="text-[10px] font-semibold tracking-[0.15em] text-[#348921]/70">
                          {number}
                        </span>

                        <h3 className="text-xl font-semibold tracking-tight text-[#202c23] sm:text-2xl">
                          {title}
                        </h3>
                      </div>

                      {description && (
                        <p className="max-w-[520px] text-sm leading-7 text-[#687469] sm:text-[15px]">
                          {description}
                        </p>
                      )}

                      {values && (
                        <ul className="mt-4 grid gap-x-5 gap-y-3 sm:grid-cols-2">
                          {values.map((value) => (
                            <li
                              key={value}
                              className="flex items-center gap-2.5 text-sm font-medium text-[#536456]"
                            >
                              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e8f3e2]">
                                <Check
                                  size={12}
                                  strokeWidth={2.5}
                                  className="text-[#348921]"
                                />
                              </span>
                              {value}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <ArrowUpRight
                      size={18}
                      aria-hidden="true"
                      className="mt-1 hidden shrink-0 text-[#348921]/50 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 sm:block"
                    />
                  </div>
                </StaggerItem>
              ))}

            </StaggerGroup>

            {/* Closing statement */}
            <div className="mt-7 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#348921]" />
              <p className="text-xs leading-6 text-[#687469] sm:text-sm">
                Guided by principles. Focused on lasting partnerships.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MissionVisionValues