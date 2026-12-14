import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { PRODUCT_CARDS } from '../data/studioData'

gsap.registerPlugin(ScrollTrigger)

export default function ProductCardsSection({ onSelectProduct }) {
  const [startIdx, setStartIdx] = useState(0)
  const [spotlightOffset, setSpotlightOffset] = useState(1) // 2nd card elevated by default like frame 017
  const sectionRef = useRef(null)
  const headerRef = useRef(null)

  const total = PRODUCT_CARDS.length

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const prev = () => setStartIdx((i) => (i - 1 + total) % total)
  const next = () => setStartIdx((i) => (i + 1) % total)

  const visible = [0, 1, 2, 3].map((offset) => {
    const idx = (startIdx + offset) % total
    return { ...PRODUCT_CARDS[idx], offset }
  })

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#F2EEE6] py-20 md:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-12">
        {/* Header */}
        <div ref={headerRef} className="mb-12 md:mb-14">
          <span className="block text-[10px] tracking-[0.26em] uppercase text-[#6E685F] mb-2">
            Materials and Craftsmanship
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.35rem] tracking-[0.07em] text-[#141311] uppercase font-normal">
            Product Collection Cards
          </h2>
        </div>

        {/* 4-Card Carousel with Elevated Spotlight Card */}
        <div className="relative">
          <button
            onClick={prev}
            aria-label="Previous products"
            className="hidden lg:flex absolute -left-6 top-[44%] -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full bg-white text-[#141311] shadow-[0_8px_24px_rgba(20,18,15,0.12)] border border-[#E5DFD3] transition-all duration-300 hover:scale-105 hover:bg-[#141311] hover:text-white cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 stroke-[1.5]" />
          </button>

          <button
            onClick={next}
            aria-label="Next products"
            className="hidden lg:flex absolute -right-6 top-[44%] -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full bg-white text-[#141311] shadow-[0_8px_24px_rgba(20,18,15,0.12)] border border-[#E5DFD3] transition-all duration-300 hover:scale-105 hover:bg-[#141311] hover:text-white cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 stroke-[1.5]" />
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-center lg:px-6">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((card) => {
                const isSpotlight = card.offset === spotlightOffset
                return (
                  <motion.div
                    key={card.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{
                      opacity: 1,
                      y: isSpotlight ? -14 : 0,
                      scale: isSpotlight ? 1.035 : 0.98,
                    }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    onMouseEnter={() => setSpotlightOffset(card.offset)}
                    onClick={() => onSelectProduct(card)}
                    className={`group cursor-pointer bg-white transition-shadow duration-500 ${
                      isSpotlight
                        ? 'z-10 shadow-[0_24px_56px_-18px_rgba(20,18,15,0.2)]'
                        : 'shadow-[0_10px_28px_-12px_rgba(20,18,15,0.1)] hover:shadow-[0_18px_40px_-14px_rgba(20,18,15,0.16)]'
                    }`}
                  >
                    <div className="aspect-square overflow-hidden bg-[#EAE5DB]">
                      <img
                        src={card.image}
                        alt={card.title}
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-106"
                      />
                    </div>
                    <div className="px-5 py-4 bg-white">
                      <h3 className="font-display text-sm sm:text-[15px] tracking-[0.09em] text-[#141311] uppercase">
                        {card.title}
                      </h3>
                      <p className="mt-1 text-[10px] tracking-[0.16em] uppercase text-[#6E685F]">
                        {card.category}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile Arrows + 5-Segment Track Indicator Matching Frame 017 */}
        <div className="mt-12 flex items-center justify-center gap-4">
          <button
            onClick={prev}
            aria-label="Previous products mobile"
            className="flex lg:hidden h-9 w-9 items-center justify-center rounded-full bg-white text-[#141311] border border-[#E5DFD3] shadow-sm cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 stroke-[1.5]" />
          </button>

          <div className="flex items-center w-48 sm:w-80 h-[2px] bg-[#D6CFC2] overflow-hidden">
            {Array.from({ length: 5 }).map((_, i) => {
              const activeSeg = startIdx % 5
              return (
                <button
                  key={i}
                  onClick={() => setStartIdx(i % total)}
                  aria-label={`Product slider position ${i + 1}`}
                  className={`h-full flex-1 transition-colors duration-300 cursor-pointer ${
                    activeSeg === i ? 'bg-[#141311]' : 'bg-transparent hover:bg-[#ACA496]'
                  }`}
                />
              )
            })}
          </div>

          <button
            onClick={next}
            aria-label="Next products mobile"
            className="flex lg:hidden h-9 w-9 items-center justify-center rounded-full bg-white text-[#141311] border border-[#E5DFD3] shadow-sm cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 stroke-[1.5]" />
          </button>
        </div>
      </div>
    </section>
  )
}
