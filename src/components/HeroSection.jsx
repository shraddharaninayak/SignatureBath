import { motion, useReducedMotion } from 'framer-motion'
import { HERO_FEATURE_IMAGE, HERO_HOTSPOTS } from '../data/studioData'

export default function HeroSection({
  ready = true,
  onExplore,
  onSelectHotspot,
}) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="hero"
      aria-label="The Signature Bath Studio Hero"
      className="relative w-full h-[84svh] min-h-[560px] lg:h-[715px] xl:h-[760px] mt-[96px] lg:mt-0 overflow-hidden bg-[#1A1917]"
    >
      {/* Full-bleed edge-to-edge luxury bath suite photograph */}
      <img
        src={HERO_FEATURE_IMAGE}
        alt="Sunlit Roman travertine sanctuary with sculpted freestanding bath and brushed champagne brass floor mixer"
        fetchPriority="high"
        className="block h-full w-full object-cover object-[66%_54%] lg:object-center select-none"
      />

      {/* Subtle lower-third dark scrim for typography legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black/68 via-black/30 to-transparent"
      />

      {/* Interactive LUSSO-Style Circular Hotspots (Desktop & Mobile positioned clear of text) */}
      {HERO_HOTSPOTS.map((spot) => (
        <button
          key={spot.id}
          type="button"
          onClick={() => onSelectHotspot?.(spot)}
          aria-label={`Shop ${spot.title}`}
          className={`group absolute -translate-x-1/2 -translate-y-1/2 z-20 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-white/85 bg-black/55 backdrop-blur-[2px] transition-transform duration-300 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer ${spot.posClass}`}
        >
          <span className="h-2.5 w-2.5 rounded-full bg-white transition-transform duration-300 group-hover:scale-125" />
        </button>
      ))}

      {/* Centered Lower-Third Uppercase Extended Typography */}
      <div className="absolute inset-x-0 bottom-0 z-20 mx-auto max-w-[820px] px-6 pb-9 sm:pb-12 lg:pb-11 text-center">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-ui text-[10px] sm:text-[11px] font-medium tracking-[0.18em] uppercase text-white/95">
            A New Perspective On
          </p>

          <h1 className="mt-2 font-ui text-xl sm:text-3xl lg:text-[2.15rem] font-medium tracking-[0.14em] uppercase text-white leading-[1.2]">
            The Art of Immersion
          </h1>

          <p className="mt-3 mx-auto max-w-[60ch] font-ui text-[10px] sm:text-[11px] font-normal tracking-[0.12em] uppercase leading-[1.65] text-white/90">
            Our Signature Collection unites sculpted stone bathtubs, travertine
            vanities, and precision brassware, each crafted with enduring
            architectural calm.
          </p>

          <div className="mt-5 sm:mt-6">
            <button
              type="button"
              onClick={onExplore}
              className="inline-flex items-center justify-center bg-[#FFFFFF] text-[#1A1917] px-7 py-3 font-ui text-[11px] font-medium tracking-[0.16em] uppercase transition-colors duration-250 hover:bg-[#F2F0EA] focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
            >
              Shop Now
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
