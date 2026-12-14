import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { COLLECTION_SLIDES } from '../data/studioData'

gsap.registerPlugin(ScrollTrigger)

export default function CollectionShowcase({ onSelectProduct, onExploreMore }) {
  const [startIndex, setStartIndex] = useState(0)
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const cardsRef = useRef(null)

  const total = COLLECTION_SLIDES.length

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, {
        y: 34,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      })

      gsap.from(cardsRef.current, {
        y: 44,
        opacity: 0,
        duration: 1,
        delay: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const prevSlide = () => {
    setStartIndex((prev) => (prev - 3 + total) % total)
  }

  const nextSlide = () => {
    setStartIndex((prev) => (prev + 3) % total)
  }

  const visibleCards = [0, 1, 2].map((offset) => {
    const idx = (startIndex + offset) % total
    return { ...COLLECTION_SLIDES[idx], slot: offset }
  })

  const activePage = Math.floor(startIndex / 3) % 2

  return (
    <section
      id="collections"
      ref={sectionRef}
      className="relative bg-[#F6F3ED] py-20 md:py-28 lg:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-12">
        {/* Top Row: 02 / THE COLLECTION + EXPLORE MORE */}
        <div
          ref={headerRef}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14 md:mb-16"
        >
          <div>
            <span className="block font-display text-sm tracking-[0.2em] text-[#6E685F] mb-1.5">
              02
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] tracking-[0.08em] text-[#141311] uppercase font-normal">
              The Collection
            </h2>
          </div>

          <button
            onClick={onExploreMore}
            className="editorial-link text-[#141311] self-start sm:self-end pb-1 cursor-pointer"
          >
            <span>Explore More</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 3-Card Carousel with Elevated Center Card (Exact reference geometry) */}
        <div ref={cardsRef} className="relative">
          {/* Desktop Left Circular Navigation Arrow */}
          <button
            onClick={prevSlide}
            aria-label="Previous collection"
            className="hidden md:flex absolute -left-6 top-[44%] -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full bg-white text-[#141311] shadow-[0_8px_24px_rgba(20,18,15,0.12)] border border-[#E5DFD3] transition-all duration-300 hover:scale-105 hover:bg-[#141311] hover:text-white cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 stroke-[1.5]" />
          </button>

          {/* Desktop Right Circular Navigation Arrow */}
          <button
            onClick={nextSlide}
            aria-label="Next collection"
            className="hidden md:flex absolute -right-6 top-[44%] -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full bg-white text-[#141311] shadow-[0_8px_24px_rgba(20,18,15,0.12)] border border-[#E5DFD3] transition-all duration-300 hover:scale-105 hover:bg-[#141311] hover:text-white cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 stroke-[1.5]" />
          </button>

          {/* 3 Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-center md:px-6">
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleCards.map((item) => {
                const isCenter = item.slot === 1
                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 18, scale: 0.96 }}
                    animate={{
                      opacity: 1,
                      y: isCenter ? -14 : 0,
                      scale: isCenter ? 1.03 : 0.98,
                    }}
                    exit={{ opacity: 0, y: -12, scale: 0.95 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => onSelectProduct(item)}
                    className={`group cursor-pointer bg-white transition-shadow duration-500 ${
                      isCenter
                        ? 'z-10 shadow-[0_26px_60px_-18px_rgba(20,18,15,0.2)]'
                        : 'shadow-[0_12px_32px_-12px_rgba(20,18,15,0.09)] hover:shadow-[0_20px_44px_-15px_rgba(20,18,15,0.15)]'
                    }`}
                  >
                    <div className="relative aspect-[4/3] md:aspect-square overflow-hidden bg-[#EAE5DB]">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-107"
                      />
                      <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />
                    </div>

                    <div className="px-6 py-5 md:py-6 bg-white">
                      <h3 className="font-display text-lg lg:text-xl tracking-[0.09em] text-[#141311] uppercase">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[11px] tracking-[0.14em] uppercase text-[#6E685F]">
                        {item.subtitle}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Controls + 3-Segment Minimal Progress Track */}
        <div className="mt-12 md:mt-14 flex items-center justify-center gap-4">
          <button
            onClick={prevSlide}
            aria-label="Previous collection mobile"
            className="flex md:hidden h-9 w-9 items-center justify-center rounded-full bg-white text-[#141311] border border-[#E5DFD3] shadow-sm cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 stroke-[1.5]" />
          </button>

          <div className="flex items-center gap-2.5">
            {[0, 1].map((seg) => (
              <button
                key={seg}
                onClick={() => setStartIndex(seg * 3)}
                aria-label={`Collection group ${seg + 1}`}
                className={`h-[2.5px] transition-all duration-400 cursor-pointer ${
                  activePage === seg
                    ? 'w-10 bg-[#141311]'
                    : 'w-7 bg-[#CFC8BB] hover:bg-[#8E867B]'
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            aria-label="Next collection mobile"
            className="flex md:hidden h-9 w-9 items-center justify-center rounded-full bg-white text-[#141311] border border-[#E5DFD3] shadow-sm cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 stroke-[1.5]" />
          </button>
        </div>
      </div>
    </section>
  )
}
