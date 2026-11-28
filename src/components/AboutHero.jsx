import { useEffect, useState } from 'react'
import { Reveal } from './AboutMotion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import labImage from '../assets/about/about hero.png'

const heroSlides = [
  {
    eyebrow: 'ABOUT CONSTROCHEM',
    lineOne: 'Chemistry That',
    highlight: 'Drives Progress.',
    description:
      'Delivering dependable chemical solutions through quality, technical expertise and a commitment to industrial excellence.',
  },
  {
    eyebrow: 'OUR VISION',
    lineOne: 'Innovation For',
    highlight: 'A Better Future.',
    description:
      'Supporting evolving industrial needs with thoughtful solutions, reliable service and a forward-looking approach.',
  },
  {
    eyebrow: 'OUR COMMITMENT',
    lineOne: 'Quality In',
    highlight: 'Every Detail.',
    description:
      'Building lasting business relationships through consistency, customer focus and a dedication to dependable solutions.',
  },
]

function AboutHero() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [textVisible, setTextVisible] = useState(true)

  useEffect(() => {
    let pendingTimeout

    const interval = window.setInterval(() => {
      setTextVisible(false)

      pendingTimeout = window.setTimeout(() => {
        setActiveSlide((current) => (current + 1) % heroSlides.length)
        setTextVisible(true)
      }, 300)
    }, 6000)

    return () => {
      window.clearInterval(interval)
      window.clearTimeout(pendingTimeout)
    }
  }, [])

  const slide = heroSlides[activeSlide]

  const goToSlide = (index) => {
    setActiveSlide(index)
    setTextVisible(true)
  }

  return (
    <section
      id="about"
      className="relative isolate flex min-h-[680px] items-center overflow-hidden bg-white sm:min-h-[720px] lg:min-h-[780px]"
    >
      <span id="home" aria-hidden="true" className="absolute top-0" />

      {/* Background hero image */}
      <div className="absolute inset-0 z-0">
        <img
          src={labImage}
          alt="Constrochem chemical distribution and international supply operations"
          fetchPriority="high"
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Light overlay to keep the text readable */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-white/25"
      />

      {/* Stronger white gradient on the left, image remains visible on the right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-white/95 via-white/85 to-white/5"
      />

      {/* Left-aligned hero content */}
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 py-24 sm:px-8 lg:px-14 xl:px-16">
        <div className="grid grid-cols-1 items-center lg:grid-cols-2">
          <div className="max-w-[650px]">
            <Reveal direction="up" className="w-full">
              <div
                className={`text-left transition-all duration-300 ease-out ${
                  textVisible
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-2 opacity-0'
                }`}
              >
                <p className="mb-6 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.25em] text-[#286d1b] sm:text-xs">
                  <span className="h-px w-8 bg-[#348921]" />
                  {slide.eyebrow}
                </p>

                <h1
                  aria-live="polite"
                  className="text-[clamp(2.7rem,5.4vw,5.5rem)] font-semibold leading-[1.06] tracking-[-0.045em] text-[#17251a]"
                >
                  {slide.lineOne}
                  <span className="mt-2 block text-[#28751f]">
                    {slide.highlight}
                  </span>
                </h1>

                <div className="mt-7 h-[3px] w-16 overflow-hidden rounded-full bg-[#348921]/20">
                  <div
                    key={activeSlide}
                    className="h-full origin-left rounded-full bg-[#348921] animate-[grow_700ms_ease-out_both]"
                  />
                </div>

                <p className="mt-7 max-w-[540px] text-sm font-medium leading-7 text-[#29382d] sm:text-base sm:leading-8 lg:text-lg">
                  {slide.description}
                </p>

                <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row">
                  <a
                    href="/products"
                    className="group inline-flex min-h-[52px] items-center justify-center gap-3 rounded-md bg-[#348921] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#286d1b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#348921] focus-visible:ring-offset-2"
                  >
                    Explore Our Solutions
                    <ArrowUpRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </a>

                  <a
                    href="#contact"
                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-md border border-[#348921]/40 bg-white/90 px-7 py-4 text-sm font-semibold text-[#234a27] shadow-sm transition-colors duration-300 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#348921]"
                  >
                    Connect With Us
                    <ArrowUpRight size={17} />
                  </a>
                </div>
              </div>

              {/* Clickable slide indicators */}
              <div className="mt-10 flex items-center justify-start gap-3">
                {heroSlides.map((item, index) => (
                  <button
                    key={item.eyebrow}
                    type="button"
                    onClick={() => goToSlide(index)}
                    aria-label={`Show ${item.eyebrow.toLowerCase()} slide`}
                    aria-pressed={activeSlide === index}
                    className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#348921] focus-visible:ring-offset-4 ${
                      activeSlide === index
                        ? 'w-10 bg-[#348921]'
                        : 'w-4 bg-[#348921]/45 hover:bg-[#348921]/75'
                    }`}
                  />
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right side intentionally left open for the hero image */}
          <div aria-hidden="true" className="hidden lg:block min-h-[400px]" />
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about-content"
        className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[#263a29] transition-colors hover:text-[#348921]"
        aria-label="Discover more about Constrochem"
      >
        <span className="text-[9px] font-bold uppercase tracking-[0.2em]">
          Discover More
        </span>
        <ArrowDown size={17} className="animate-bounce" />
      </a>

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 z-10 h-px w-full bg-[#348921]/30"
      />

      <style>{`
        @keyframes grow {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-bounce {
            animation: none;
          }
        }
      `}</style>
    </section>
  )
}

export default AboutHero
