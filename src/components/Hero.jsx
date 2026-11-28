
import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Atom,
} from 'lucide-react'

import heroImage from '../assets/hero imged.png'

// Text animation variants
function Molecule({ className = '', reverse = false }) {
  const atoms = [
    [40, 75, 11], [91, 42, 15], [151, 78, 20],
    [207, 39, 12], [270, 82, 17], [235, 143, 19],
    [171, 155, 14], [104, 177, 15], [45, 139, 11],
    [75, 222, 10], [220, 211, 13], [285, 188, 11],
    [115, 12, 9], [228, 12, 10], [298, 45, 8],
    [14, 110, 9], [144, 218, 9], [201, 245, 8],
    [301, 126, 8], [57, 197, 7], [188, 99, 9],
    [251, 224, 8],
  ]

  const bonds = [
    [0, 1], [1, 2], [2, 3], [3, 4],
    [4, 5], [5, 6], [6, 2], [2, 7],
    [7, 6], [7, 8], [8, 0], [7, 9],
    [6, 10], [10, 5], [10, 11], [4, 11],
    [1, 12], [12, 2], [3, 13], [4, 14],
    [8, 15], [7, 16], [10, 17], [11, 18],
    [8, 19], [2, 20], [10, 21], [20, 5],
    [1, 8], [6, 20], [5, 21],
  ]

  const id = reverse ? 'mol-reverse' : 'mol-main'

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute ${className} ${
        reverse
          ? 'animate-[molecule-float-reverse_17s_ease-in-out_infinite]'
          : 'animate-[molecule-float_13s_ease-in-out_infinite]'
      } motion-reduce:animate-none`}
    >
      <svg viewBox="0 0 320 260" className="h-auto w-full overflow-visible">
        <defs>
          <radialGradient id={`${id}-glass`} cx="27%" cy="20%" r="85%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="28%" stopColor="#EDFFEA" />
            <stop offset="58%" stopColor="#A9DB9A" />
            <stop offset="84%" stopColor="#348921" />
            <stop offset="100%" stopColor="#123F2A" />
          </radialGradient>

          <linearGradient id={`${id}-bond`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity=".95" />
            <stop offset="50%" stopColor="#348921" stopOpacity=".85" />
            <stop offset="100%" stopColor="#102B3A" stopOpacity=".7" />
          </linearGradient>

          <filter
            id={`${id}-shadow`}
            x="-80%"
            y="-80%"
            width="260%"
            height="260%"
          >
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>

        <g
          stroke={`url(#${id}-bond)`}
          strokeWidth="3.5"
          strokeLinecap="round"
        >
          {bonds.map(([a, b], index) => (
            <line
              key={index}
              x1={atoms[a][0]}
              y1={atoms[a][1]}
              x2={atoms[b][0]}
              y2={atoms[b][1]}
            />
          ))}
        </g>

        <g
          stroke="#FFFFFF"
          strokeOpacity=".8"
          strokeWidth="1"
          strokeLinecap="round"
        >
          {bonds.slice(0, 16).map(([a, b], index) => (
            <line
              key={index}
              x1={atoms[a][0] - 1}
              y1={atoms[a][1] - 1}
              x2={atoms[b][0] - 1}
              y2={atoms[b][1] - 1}
            />
          ))}
        </g>

        {atoms.map(([cx, cy, r], index) => (
          <g key={index}>
            <circle
              cx={cx}
              cy={cy}
              r={r + 4}
              fill="#348921"
              opacity=".18"
              filter={`url(#${id}-shadow)`}
            />

            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill={`url(#${id}-glass)`}
              stroke="#FFFFFF"
              strokeWidth="1.3"
              strokeOpacity=".9"
            />

            <ellipse
              cx={cx - r * 0.28}
              cy={cy - r * 0.34}
              rx={r * 0.32}
              ry={r * 0.17}
              fill="#FFFFFF"
              opacity=".95"
              transform={`rotate(-35 ${cx} ${cy})`}
            />

            <circle
              cx={cx + r * 0.3}
              cy={cy + r * 0.32}
              r={r * 0.13}
              fill="#FFFFFF"
              opacity=".65"
            />
          </g>
        ))}
      </svg>
    </div>
  )
}

function FloatingParticles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2] overflow-hidden motion-reduce:hidden"
    >
      {Array.from({ length: 15 }, (_, i) => (
        <span
          key={i}
          className="absolute block rounded-full border border-white/90 bg-gradient-to-br from-white via-emerald-200/80 to-[#348921]/60 shadow-[inset_-3px_-4px_7px_rgba(16,43,58,.15),inset_2px_2px_4px_white,0_5px_15px_rgba(52,137,33,.2)] animate-[particle-float_8s_ease-in-out_infinite]"
          style={{
            left: `${(i * 37 + 9) % 96}%`,
            top: `${(i * 29 + 13) % 92}%`,
            width: 5 + ((i * 7) % 8),
            height: 5 + ((i * 7) % 8),
            animationDelay: `${-(i % 8)}s`,
          }}
        />
      ))}
    </div>
  )
}

function Hero() {
  const [imageLoaded, setImageLoaded] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  // Parent animation: each text element appears in sequence.
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.16,
        delayChildren: shouldReduceMotion ? 0 : 0.12,
      },
    },
  }

  // Individual elements slide in from the left.
  const textVariants = {
    hidden: {
      opacity: shouldReduceMotion ? 1 : 0,
      y: shouldReduceMotion ? 0 : 10,
    },
    visible: {
      opacity: 1,
        y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.55,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#F7FAF8] text-[#102B3A]"
    >
      {/* Desktop background image */}
      <div className="absolute inset-0 z-0 hidden overflow-hidden lg:block">
        <img
          src={heroImage}
          alt=""
          aria-hidden="true"
          onLoad={() => setImageLoaded(true)}
          className={`h-full w-full object-cover object-center transition-opacity duration-700 ${
            imageLoaded ? 'opacity-100' : 'opacity-100'
          }`}
        />
      </div>

      {/* Desktop readability overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] hidden bg-[linear-gradient(90deg,#F7FAF8_0%,rgba(247,250,248,.98)_28%,rgba(247,250,248,.88)_43%,rgba(247,250,248,.30)_64%,rgba(5,35,26,.12)_100%)] lg:block"
      />

      {/* Mobile background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,rgba(52,137,33,.10),transparent_55%)] lg:hidden"
      />

      <div className="relative z-[3] mx-auto flex min-h-0 max-w-[1600px] flex-col px-4 pb-8 pt-8 sm:px-7 sm:pt-12 md:px-9 lg:h-[min(820px,calc(100svh-90px))] lg:min-h-[690px] lg:max-h-[820px] lg:px-12 lg:pb-8 lg:pt-12 xl:px-16 2xl:px-20">

        {/* Animated text content */}
        <motion.div
          className="relative z-[4] w-full max-w-[760px] lg:max-w-[59%]"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Small heading */}
          <motion.div
            variants={textVariants}
            className="mb-5 flex items-center gap-3 sm:mb-7"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-emerald-200 bg-white/90 text-[#348921] shadow-sm">
              <Atom size={19} />
            </span>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[.19em] text-[#348921] sm:text-[11px] sm:tracking-[.24em]">
                Specialty Chemicals
              </p>

              <p className="mt-1 text-[9px] font-semibold uppercase tracking-[.12em] text-slate-500 sm:text-[10px] sm:tracking-[.18em]">
                Material Solutions · Global Expertise
              </p>
            </div>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            variants={textVariants}
            className="max-w-[720px] text-[clamp(2.3rem,8.4vw,5.4rem)] font-semibold leading-[1.04] tracking-[-.055em] sm:text-[clamp(3rem,6vw,5.4rem)] lg:text-[clamp(3.3rem,5.1vw,5.4rem)]"
          >
            Your Trusted Partner for Chemical Imports &amp; Distribution
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={textVariants}
            className="mt-5 max-w-[540px] text-[13px] leading-6 text-slate-600 sm:mt-6 sm:text-base sm:leading-8"
          >
            Constrochem Resource Pvt. Ltd. specialises in sourcing, importing
            and supplying speciality and commodity chemicals to businesses
            across India. We connect global chemical sources with Indian
            industries through dependable procurement, quality-focused
            sourcing and efficient distribution.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={textVariants}
            className="mt-6 flex flex-col gap-3 min-[400px]:flex-row sm:mt-8"
          >
            <a
              href="#products"
              className="group inline-flex min-h-[50px] w-full items-center justify-center gap-3 rounded-full bg-[#348921] px-5 py-3 text-sm font-bold text-white shadow-[0_10px_30px_rgba(52,137,33,.2)] transition duration-300 hover:-translate-y-1 hover:bg-[#286E1B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#348921] min-[400px]:w-auto sm:min-h-[54px] sm:px-7"
            >
              Explore Our Chemicals

              <span className="flex size-7 items-center justify-center rounded-full bg-white/15 transition-transform group-hover:translate-x-1">
                <ArrowRight size={16} />
              </span>
            </a>

            <a
              href="/contact"
              className="group inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-white/90 px-5 py-3 text-sm font-semibold text-[#102B3A] transition duration-300 hover:border-emerald-400 hover:bg-white min-[400px]:w-auto sm:min-h-[54px] sm:px-6"
            >
              Enquire Now

              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </motion.div>
        </motion.div>

        {/* Mobile image panel */}
        <div className="relative mt-7 h-[210px] w-full overflow-hidden rounded-2xl border border-white bg-[#DCE9E0] shadow-[0_18px_45px_rgba(16,43,58,.12)] sm:mt-9 sm:h-[280px] md:h-[320px] lg:hidden">
          <img
            src={heroImage}
            alt="Constrochem specialty chemical and material solutions"
            onLoad={() => setImageLoaded(true)}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#102B3A]/10 via-transparent to-[#102B3A]/20" />

          <Molecule className="right-[-5%] top-[3%] w-[180px] sm:right-[4%] sm:w-[235px]" />

          <Molecule
            reverse
            className="bottom-[-8%] left-[-4%] w-[135px] sm:left-[8%] sm:w-[175px]"
          />

          <div className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/85 px-3 py-2 text-[10px] font-semibold text-[#102B3A] shadow-lg backdrop-blur-md sm:bottom-4 sm:left-4 sm:text-xs">
            <span className="size-2 rounded-full bg-[#348921]" />
            Quality · Innovation · Reliability
          </div>
        </div>

        {/* Desktop molecule decorations */}
        <div className="pointer-events-none absolute inset-0 z-[2] hidden overflow-hidden lg:block">
          <Molecule className="right-[-4%] bottom-[2%] w-[190px] xl:right-[-1%] xl:w-[245px]" />

          <div className="absolute right-[12%] top-[18%] size-36 animate-[hero-glow_7s_ease-in-out_infinite] rounded-full bg-emerald-400/20 blur-3xl motion-reduce:animate-none" />
        </div>

        {/* Floating particles */}
        <div className="pointer-events-none absolute inset-0 z-[2] overflow-hidden">
          <FloatingParticles />
        </div>

        {/* Desktop footer */}
        <div className="relative z-[4] mt-6 hidden items-center justify-between border-t border-slate-200/60 pt-4 lg:flex" />
      </div>

      {/* Animations */}
      <style>{`
        @keyframes molecule-float {
          0%, 100% {
            transform: perspective(700px) translate3d(0,0,0) rotateY(-7deg) rotateZ(-2deg);
          }
          50% {
            transform: perspective(700px) translate3d(-7px,-10px,10px) rotateY(7deg) rotateZ(2deg);
          }
        }

        @keyframes molecule-float-reverse {
          0%, 100% {
            transform: perspective(700px) translate3d(0,0,0) rotateY(7deg) rotateZ(2deg);
          }
          50% {
            transform: perspective(700px) translate3d(7px,10px,-5px) rotateY(-7deg) rotateZ(-2deg);
          }
        }

        @keyframes particle-float {
          0%, 100% {
            transform: translate3d(0,0,0);
          }
          50% {
            transform: translate3d(6px,-12px,0);
          }
        }

        @keyframes hero-glow {
          0%, 100% {
            opacity: .35;
            transform: scale(.9);
          }
          50% {
            opacity: .8;
            transform: scale(1.15);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          #home *, #home *::before, #home *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>
    </section>
  )
}

export default Hero
