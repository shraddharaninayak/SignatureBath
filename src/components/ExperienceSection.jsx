import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import { EXPERIENCE_CHAPTERS } from '../data/studioData'

gsap.registerPlugin(ScrollTrigger)

export default function ExperienceSection({ onExploreExperience }) {
  const [chapterIdx, setChapterIdx] = useState(0)
  const sectionRef = useRef(null)
  const bgRef = useRef(null)

  const chapter = EXPERIENCE_CHAPTERS[chapterIdx]

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { scale: 1.09, yPercent: -5 },
        {
          scale: 1.0,
          yPercent: 5,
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

  return (
    <section id="story" ref={sectionRef} className="relative w-full bg-[#F6F3ED]">
      {/* Top Cream Header Band (Matches frame 018) */}
      <div className="mx-auto max-w-[1360px] px-6 md:px-12 pt-5 pb-7 md:pt-7 md:pb-9 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] tracking-[0.07em] text-[#141311] uppercase font-normal">
          The Signature Experience
        </h2>

        <button
          onClick={() =>
            setChapterIdx((i) => (i + 1) % EXPERIENCE_CHAPTERS.length)
          }
          className="editorial-link text-[#141311] self-start sm:self-auto cursor-pointer"
        >
          <span>Explore</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Full-bleed Architectural Panoramic Experience (Matches frames 019-022) */}
      <div className="relative h-[68vh] sm:h-[76vh] md:h-[84vh] w-full overflow-hidden bg-[#181614]">
        <div ref={bgRef} className="absolute inset-0">
          <AnimatePresence initial={false}>
            <motion.div
              key={chapter.id}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <img
                src={chapter.image}
                alt={`${chapter.titleLine1} ${chapter.titleLine2}`}
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#13110F]/76 via-[#13110F]/34 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Concentric Architectural Water Ripple Reveal Ring (Matches frames 020-021) */}
        <motion.div
          key={`ripple-a-${chapter.id}`}
          initial={{ scale: 0.35, opacity: 0.55 }}
          animate={{ scale: 2.1, opacity: 0 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          className="pointer-events-none absolute left-[52%] top-[56%] -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full border border-white/40"
        />
        <motion.div
          key={`ripple-b-${chapter.id}`}
          initial={{ scale: 0.25, opacity: 0.45 }}
          animate={{ scale: 1.6, opacity: 0 }}
          transition={{ duration: 1.1, delay: 0.12, ease: 'easeOut' }}
          className="pointer-events-none absolute left-[52%] top-[56%] -translate-x-1/2 -translate-y-1/2 h-48 w-48 rounded-full border border-white/35"
        />

        {/* Left-Aligned Overlay Copy: BEAUTY IN EVERY CURVE (Matches frame 022) */}
        <div className="relative z-10 mx-auto flex h-full max-w-[1360px] items-center px-6 md:px-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={chapter.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-lg"
            >
              <h3 className="font-display text-3xl sm:text-4xl md:text-5xl tracking-[0.09em] text-[#FAF8F4] uppercase leading-[1.12] font-normal">
                {chapter.titleLine1}
                <br />
                {chapter.titleLine2}
              </h3>

              <p className="mt-5 text-sm sm:text-[15px] leading-relaxed font-light text-[#FAF8F4]/85 max-w-md">
                {chapter.body}
              </p>

              <div className="mt-8">
                <button
                  onClick={() => onExploreExperience(chapter)}
                  className="group inline-flex items-center gap-4 border border-[#FAF8F4]/60 bg-black/20 backdrop-blur-[2px] px-6 py-3 text-[10px] tracking-[0.22em] uppercase text-[#FAF8F4] transition-all duration-300 hover:bg-[#FAF8F4] hover:text-[#141311] cursor-pointer"
                >
                  <span>{chapter.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom 4 Horizontal Pill Switchers (Matches frame 022) */}
        <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
          {EXPERIENCE_CHAPTERS.map((ch, idx) => (
            <button
              key={ch.id}
              onClick={() => setChapterIdx(idx)}
              aria-label={`${ch.titleLine1} ${ch.titleLine2}`}
              className={`h-[3px] rounded-full transition-all duration-400 cursor-pointer ${
                chapterIdx === idx
                  ? 'w-9 bg-white'
                  : 'w-4 bg-white/45 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
