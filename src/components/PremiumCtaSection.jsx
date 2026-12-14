import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const CTA_QUOTES = [
  {
    eyebrow: 'PRIVATE CONSULTATION',
    lines: ['YOUR MOMENT OF', 'STILLNESS STARTS HERE.', 'EXPLORE SIGNATURE.'],
    cta: 'Explore Collection',
  },
  {
    eyebrow: 'SHOWROOM EXPERIENCE',
    lines: ['ARCHITECTURAL CRAFT', 'CURATED IN PERSON.', 'VISIT OUR STUDIO.'],
    cta: 'Book Showroom Visit',
  },
  {
    eyebrow: 'BESPOKE PROJECTS',
    lines: ['SCULPTED SANCTUARIES', 'TAILORED TO SPACE.', 'SPEAK WITH AN EXPERT.'],
    cta: 'Inquire Now',
  },
]

export default function PremiumCtaSection({ onOpenInquiry }) {
  const [activeDot, setActiveDot] = useState(0)
  const sectionRef = useRef(null)
  const textRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(textRef.current, {
        y: 36,
        opacity: 0,
        duration: 0.95,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const current = CTA_QUOTES[activeDot]

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative bg-[#F6F3ED] py-28 md:py-36 lg:py-40 overflow-hidden"
    >
      {/* Subtle Concentric Water-Ripple Background (Matches frames 023-024) */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        {[1, 2, 3, 4].map((ring) => (
          <div
            key={ring}
            className="absolute left-1/2 top-1/2 rounded-full border border-[#CFC6B8]/45"
            style={{
              width: `${ring * 230}px`,
              height: `${ring * 230}px`,
              animation: `rippleExpand ${6 + ring * 1.4}s ease-out infinite`,
              animationDelay: `${ring * 0.9}s`,
            }}
          />
        ))}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at center, rgba(226,219,207,0.45) 0%, rgba(246,243,237,0.92) 65%)',
          }}
        />
      </div>

      {/* Centered Editorial Copy */}
      <div
        ref={textRef}
        className="relative z-10 mx-auto max-w-3xl px-6 text-center"
      >
        <span className="block font-display text-xl sm:text-2xl tracking-[0.14em] text-[#141311] mb-4">
          09
        </span>

        <span className="block text-[10px] tracking-[0.28em] uppercase text-[#6E685F] mb-5">
          {current.eyebrow}
        </span>

        <motion.h2
          key={activeDot}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="font-display text-3xl sm:text-4xl md:text-[3.1rem] tracking-[0.06em] text-[#141311] uppercase leading-[1.16] font-normal"
        >
          {current.lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </motion.h2>

        <div className="mt-9">
          <button
            onClick={onOpenInquiry}
            className="inline-flex items-center justify-center bg-[#141311] px-9 py-4 text-[10px] tracking-[0.24em] uppercase text-[#FAF8F4] transition-all duration-300 hover:bg-[#2C2925] hover:shadow-[0_14px_30px_rgba(20,18,15,0.2)] cursor-pointer"
          >
            {current.cta}
          </button>
        </div>

        {/* 3 Minimal Pagination Dots */}
        <div className="mt-8 flex items-center justify-center gap-2.5">
          {CTA_QUOTES.map((q, idx) => (
            <button
              key={q.eyebrow}
              onClick={() => setActiveDot(idx)}
              aria-label={q.eyebrow}
              className={`h-2 w-2 rounded-full transition-all duration-300 cursor-pointer ${
                activeDot === idx
                  ? 'bg-[#141311] scale-110'
                  : 'bg-[#BEB6A8] hover:bg-[#7A7368]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
