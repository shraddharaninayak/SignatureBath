import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { SHOWER_EXPERIENCE_IMAGE, SHOWER_MODES } from '../data/studioData'

export default function WaterImmersionSection() {
  const [activeMode, setActiveMode] = useState(0)
  const prefersReducedMotion = useReducedMotion()

  const currentMode = SHOWER_MODES[activeMode]

  return (
    <section
      aria-label="Shower Experience"
      className="relative h-[64vh] sm:h-[72vh] md:h-[82vh] min-h-[520px] w-full overflow-hidden bg-[#1B1917]"
    >
      {/* Static high-resolution marble shower visual */}
      <img
        src={SHOWER_EXPERIENCE_IMAGE}
        alt="Luxury marble rainfall shower with multi-jet water flow"
        className="block h-full w-full object-cover object-[48%_50%] md:object-center select-none"
      />

      {/* Subtle architectural vignette scrims for typography contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0D0C0A]/25 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-[#0D0C0A]/72 via-[#0D0C0A]/32 to-transparent"
      />

      {/* Bottom-Center Editorial Overlay & Minimal Slide Indicators */}
      <div className="absolute bottom-8 sm:bottom-10 left-0 right-0 z-20 flex flex-col items-center px-6 text-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentMode.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 max-w-lg"
          >
            <span className="block text-[9px] sm:text-[10px] tracking-[0.34em] uppercase text-[#FAF8F4]/85 mb-2">
              {currentMode.label}
            </span>
            <h2 className="font-display text-xl sm:text-2xl md:text-[1.75rem] tracking-[0.16em] uppercase font-normal text-[#FAF8F4] [text-shadow:0_2px_16px_rgba(0,0,0,0.38)]">
              {currentMode.heading}
            </h2>
            <p className="mt-2.5 text-xs sm:text-[13px] font-light text-[#FAF8F4]/90 leading-relaxed max-w-[44ch] mx-auto [text-shadow:0_1px_10px_rgba(0,0,0,0.4)]">
              {currentMode.description}
            </p>
          </motion.div>
        </AnimatePresence>

        <div
          className="flex items-center gap-2.5"
          role="tablist"
          aria-label="Shower experience modes"
        >
          {SHOWER_MODES.map((mode, idx) => (
            <button
              key={mode.id}
              role="tab"
              aria-selected={activeMode === idx}
              aria-label={mode.heading}
              onClick={() => setActiveMode(idx)}
              className={`h-[3px] rounded-full transition-all duration-400 focus:outline-none focus-visible:ring-1 focus-visible:ring-white cursor-pointer ${
                activeMode === idx
                  ? 'w-8 bg-white'
                  : 'w-4 bg-white/45 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
