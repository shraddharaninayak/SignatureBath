import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import heroSanctuary from '../assets/studio/hero-sanctuary.jpg'
import showerExperience from '../assets/studio/shower-experience.jpg'
import craftWashbasinVanity from '../assets/studio/craft-washbasin-vanity.jpg'
import craftVanityStorage from '../assets/studio/craft-vanity-storage.jpg'

const SLIDE_INTERVAL_MS = 4800
const CROSSFADE_DURATION = 1.5
const ZOOM_DURATION = 6.6

const HERO_SLIDES = [
  {
    id: 'sanctuary',
    src: heroSanctuary,
    alt: 'Sunlit travertine bath sanctuary with freestanding oval bathtub and brushed brass floor mixer',
    positionClass: 'object-[68%_55%] md:object-center',
  },
  {
    id: 'shower-space',
    src: showerExperience,
    alt: 'Calacatta marble walk-in rainfall shower suite with concealed matte-black fittings and side body jets',
    positionClass: 'object-[48%_50%] md:object-center',
  },
  {
    id: 'washbasin-vanity',
    src: craftWashbasinVanity,
    alt: 'Sculpted travertine countertop washbasin and fluted walnut floating vanity with brass wall mixer',
    positionClass: 'object-[50%_58%] md:object-[50%_58%]',
  },
  {
    id: 'architectural-storage',
    src: craftVanityStorage,
    alt: 'Illuminated Roman travertine architectural bath suite with recessed bronze shelving, fluted oak cabinetry, and double stone basins',
    positionClass: 'object-[50%_46%] md:object-center',
  },
]

export default function HeroSection({ ready = true, onExplore }) {
  const sectionRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const prefersReducedMotion = useReducedMotion()

  // Subtle architectural scroll parallax without pinning or scroll-jacking
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const mediaY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : ['0%', '12%']
  )

  // Preload all hero slides so crossfades remain instantaneous and stutter-free
  useEffect(() => {
    HERO_SLIDES.forEach((slide) => {
      const img = new Image()
      img.src = slide.src
    })
  }, [])

  // Smooth editorial slideshow cadence inspired by the reference
  useEffect(() => {
    if (!ready || prefersReducedMotion) return
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)
    }, SLIDE_INTERVAL_MS)
    return () => clearInterval(timer)
  }, [ready, prefersReducedMotion])

  const currentSlide = HERO_SLIDES[activeIndex]

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="The Signature Bath Studio Hero Showcase"
      className="relative h-[100svh] min-h-[620px] w-full overflow-hidden bg-[#12110F]"
    >
      {/* Full-bleed crossfading architectural photography */}
      <motion.div
        style={{ y: mediaY }}
        className="absolute inset-0 will-change-transform"
      >
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, scale: 1 }}
            animate={{
              opacity: 1,
              scale: prefersReducedMotion ? 1 : 1.055,
            }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: {
                duration: CROSSFADE_DURATION,
                ease: [0.4, 0, 0.2, 1],
              },
              scale: {
                duration: ZOOM_DURATION,
                ease: 'linear',
              },
            }}
            className="absolute inset-0 will-change-[opacity,transform]"
          >
            <img
              src={currentSlide.src}
              alt={currentSlide.alt}
              fetchPriority={activeIndex === 0 ? 'high' : 'auto'}
              decoding="async"
              className={`block h-full w-full object-cover select-none ${currentSlide.positionClass}`}
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Subtle top & bottom edge scrims for effortless typography and navbar legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-40 bg-gradient-to-b from-[#0D0C0A]/58 via-[#0D0C0A]/22 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[50%] bg-gradient-to-t from-[#0D0C0A]/68 via-[#0D0C0A]/28 to-transparent"
      />

      {/* Centered Bottom Editorial Focal Stack */}
      <div className="relative z-20 mx-auto flex h-full max-w-[1440px] flex-col items-center justify-end px-6 pb-14 sm:pb-16 md:pb-20 text-center">
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={
            ready
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: prefersReducedMotion ? 0 : 14 }
          }
          transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="text-[10px] sm:text-[11px] font-normal tracking-[0.28em] uppercase text-[#FAF8F4]/92 [text-shadow:0_1px_12px_rgba(0,0,0,0.45)]"
        >
          Where Luxury Meets Everyday Living
        </motion.p>

        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={
            ready
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: prefersReducedMotion ? 0 : 18 }
          }
          transition={{ duration: 0.95, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-2.5 sm:mt-3 font-editorial text-[2.5rem] sm:text-[3.35rem] md:text-[4rem] lg:text-[4.5rem] font-normal tracking-[0.015em] leading-[1.06] text-[#FAF8F4] [text-shadow:0_2px_24px_rgba(0,0,0,0.35)]"
        >
          The Art of Immersion
        </motion.h1>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={
            ready
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: prefersReducedMotion ? 0 : 14 }
          }
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 sm:mt-7"
        >
          <button
            onClick={onExplore}
            className="inline-flex items-center justify-center bg-[#FAF8F4] border border-[#FAF8F4] px-8 py-3.5 text-[10px] sm:text-[11px] font-medium tracking-[0.22em] uppercase text-[#141311] transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-transparent hover:text-[#FAF8F4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF8F4]/85 focus-visible:ring-offset-2 focus-visible:ring-offset-[#12110F] cursor-pointer"
          >
            Explore Collection
          </button>
        </motion.div>
      </div>
    </section>
  )
}
