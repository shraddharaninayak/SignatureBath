import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { SIGNATURE_FEATURES } from '../data/studioData'

gsap.registerPlugin(ScrollTrigger)

export default function SignatureFeature({ onExploreFeature }) {
  const [index, setIndex] = useState(0)
  const sectionRef = useRef(null)
  const imgContainerRef = useRef(null)

  const current = SIGNATURE_FEATURES[index]

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgContainerRef.current,
        { scale: 1.08 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const prev = () =>
    setIndex((i) => (i - 1 + SIGNATURE_FEATURES.length) % SIGNATURE_FEATURES.length)
  const next = () =>
    setIndex((i) => (i + 1) % SIGNATURE_FEATURES.length)

  return (
    <section ref={sectionRef} className="relative w-full bg-[#F6F3ED]">
      {/* Full-bleed Horizontal Showcase Stage */}
      <div className="relative h-[56vh] sm:h-[64vh] md:h-[74vh] w-full overflow-hidden bg-[#1D1B18]">
        <div ref={imgContainerRef} className="absolute inset-0">
          <AnimatePresence initial={false}>
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <img
                src={current.image}
                alt={current.title}
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/25" />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Left & Right Minimalist White Chevron Arrows */}
        <button
          onClick={prev}
          aria-label="Previous signature piece"
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 p-3 text-white/85 hover:text-white transition-all duration-300 hover:-translate-x-0.5 cursor-pointer"
        >
          <ChevronLeft className="w-7 h-7 stroke-[1.25]" />
        </button>

        <button
          onClick={next}
          aria-label="Next signature piece"
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 p-3 text-white/85 hover:text-white transition-all duration-300 hover:translate-x-0.5 cursor-pointer"
        >
          <ChevronRight className="w-7 h-7 stroke-[1.25]" />
        </button>

        {/* Subtle Water-Ripple Transition Ring */}
        <motion.div
          key={`ring-${current.id}`}
          initial={{ scale: 0.4, opacity: 0.45 }}
          animate={{ scale: 1.8, opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-48 w-48 rounded-full border border-white/40"
        />
      </div>

      {/* Clean Cream Editorial Caption Strip Directly Below */}
      <div className="mx-auto max-w-[1360px] px-6 md:px-12 py-8 md:py-11 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E3DDD1]">
        <div>
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
            >
              <span className="block text-[10px] tracking-[0.26em] uppercase text-[#6E685F] mb-1.5">
                {current.eyebrow}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl md:text-[2.3rem] tracking-[0.07em] text-[#141311] uppercase font-normal">
                {current.title}
              </h2>
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          onClick={() => onExploreFeature(current)}
          className="editorial-link text-[#141311] self-start md:self-end pb-1 cursor-pointer"
        >
          <span>Explore More</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </section>
  )
}
