import { ArrowUpRight, BadgeCheck, ShieldCheck, Truck } from 'lucide-react'
import { Reveal, StaggerGroup, StaggerItem } from './AboutMotion'

const features = [
  { label: 'Trusted Suppliers', Icon: BadgeCheck },
  { label: 'Quality Assured', Icon: ShieldCheck },
  { label: 'Reliable Supply', Icon: Truck },
]

function DottedWorld() {
  const dots = []
  const regions = [
    { x: 28, y: 27, rx: 17, ry: 11 },
    { x: 36, y: 54, rx: 8, ry: 19 },
    { x: 54, y: 27, rx: 10, ry: 7 },
    { x: 58, y: 48, rx: 8, ry: 17 },
    { x: 72, y: 31, rx: 19, ry: 12 },
    { x: 80, y: 57, rx: 7, ry: 5 },
  ]

  for (let y = 7; y <= 89; y += 4.5) {
    for (let x = 8; x <= 92; x += 3.8) {
      if (
        regions.some(
          (region) =>
            ((x - region.x) / region.rx) ** 2 +
              ((y - region.y) / region.ry) ** 2 <=
            1,
        )
      ) {
        dots.push(
          <circle key={`${x}-${y}`} cx={x} cy={y} r="0.72" />,
        )
      }
    }
  }

  return (
    <svg
      viewBox="0 0 100 100"
      className="h-full w-full fill-[#72bf57]/55"
      role="img"
      aria-label="Stylized dotted world map"
    >
      {dots}
    </svg>
  )
}

function GlobalSourcing() {
  return (
    <section
      id="global-sourcing"
      className="relative overflow-hidden bg-[#101b13] px-5 py-12 text-white sm:px-8 sm:py-14 lg:px-12 lg:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#348921]/15 blur-[90px]"
      />

      <div className="relative mx-auto grid max-w-[1280px] items-center gap-8 lg:grid-cols-2 lg:gap-14">

        {/* Left: Compact content */}
        <Reveal direction="left">
          <p className="mb-3 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.24em] text-[#8fd478] sm:text-xs">
            <span className="h-px w-7 bg-[#72bf57]" />
            Global Reach
          </p>

          <h2 className="max-w-[520px] text-3xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
            Global Sourcing{' '}
            <span className="text-[#8fd478]">Network</span>
          </h2>

          <p className="mt-4 max-w-[520px] text-sm leading-7 text-white/70 sm:text-base">
            We coordinate sourcing and import enquiries based on product
            specifications, availability and customer supply requirements.
          </p>

          <a
            href="#contact"
            className="group mt-6 inline-flex min-h-11 items-center gap-3 rounded-md bg-[#348921] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#419f2c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8fd478] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101b13]"
          >
            Connect With Us
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </Reveal>

        {/* Right: World map and benefits */}
        <Reveal direction="right" className="relative mx-auto w-full max-w-[560px]">
          <div className="relative mx-auto h-[190px] w-full max-w-[470px] sm:h-[225px]">
            <DottedWorld />

            <div
              aria-hidden="true"
              className="absolute inset-x-[15%] bottom-[15%] h-px bg-gradient-to-r from-transparent via-[#72bf57]/45 to-transparent"
            />
          </div>

          <StaggerGroup className="grid grid-cols-3 gap-2 sm:gap-3">
            {features.map(({ label, Icon }) => (
              <StaggerItem
                key={label}
                className="flex flex-col items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-2 py-4 text-center transition-colors duration-300 hover:border-[#72bf57]/40 hover:bg-white/[0.07] sm:py-5"
              >
                <Icon
                  size={20}
                  strokeWidth={1.6}
                  className="text-[#8fd478]"
                  aria-hidden="true"
                />
                <span className="text-[10px] font-medium leading-4 text-white/85 sm:text-xs">
                  {label}
                </span>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Reveal>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#72bf57]/40 to-transparent"
      />
    </section>
  )
}

export default GlobalSourcing
