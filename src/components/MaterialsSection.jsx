import { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import materialsBrass from '../assets/studio/materials-brass.jpg'
import materialsStoneTub from '../assets/studio/materials-stone-tub.jpg'
import tubContemporary from '../assets/studio/tub-contemporary.jpg'

const ARCHITECTURAL_SLIDES = [
  {
    id: 'champagne-brass',
    category: 'Architectural Details',
    title: 'Brushed Champagne Brass',
    description:
      'Solid brass tapware finished with multi-layer PVD resilience and ceramic disc precision, crafted to frame sculptural freestanding vessels.',
    cta: 'Explore tapware',
    image: materialsBrass,
    alt: 'Floor-mounted brushed champagne brass gooseneck mixer beside a matte stone bathtub',
    objectClass: 'object-[50%_38%]',
  },
  {
    id: 'travertine-resin',
    category: 'Architectural Details',
    title: 'Honed Travertine & Metallic Resin',
    description:
      'Hand-rubbed satin metallic exteriors paired with warm natural limestone walls and minimalist wall-mounted spouts for quiet daily rituals.',
    cta: 'Explore finishes',
    image: materialsStoneTub,
    alt: 'Satin metallic freestanding bathtub set against honed travertine walls with wall-mounted brass tapware',
    objectClass: 'object-[50%_58%]',
  },
  {
    id: 'mineral-slate',
    category: 'Architectural Details',
    title: 'Sculpted Mineral & Cleft Slate',
    description:
      'Precision-beveled mineral composite silhouettes balanced against architectural dark slate and dark gunmetal floor-standing mixers.',
    cta: 'Book consultation',
    image: tubContemporary,
    alt: 'Tapered matte white freestanding bathtub contrasted with dark slate walls and gunmetal mixer',
    objectClass: 'object-[50%_62%]',
  },
]

// Duplicated sequence enables seamless forward & backward wrap-around with a live next-slide peek
const TRACK_SLIDES = [...ARCHITECTURAL_SLIDES, ...ARCHITECTURAL_SLIDES]
const SLIDE_STEP_PCT = 85

export default function MaterialsSection({ onLearnMore }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [trackIndex, setTrackIndex] = useState(0)
  const [instant, setInstant] = useState(false)
  const prefersReducedMotion = useReducedMotion()
  const wrappingRef = useRef(false)

  const total = ARCHITECTURAL_SLIDES.length
  const currentSlide = ARCHITECTURAL_SLIDES[activeIndex]

  const goToIndex = (targetIdx) => {
    if (wrappingRef.current || targetIdx === activeIndex) return
    setInstant(false)
    if (activeIndex === total - 1 && targetIdx === 0) {
      setTrackIndex(total)
    } else {
      setTrackIndex(targetIdx)
    }
    setActiveIndex(targetIdx)
  }

  const handleNext = () => {
    if (wrappingRef.current) return
    const nextIdx = (activeIndex + 1) % total
    setInstant(false)
    setTrackIndex((prev) => (prev + 1 < TRACK_SLIDES.length ? prev + 1 : nextIdx))
    setActiveIndex(nextIdx)
  }

  const handlePrev = () => {
    if (wrappingRef.current) return
    const prevIdx = (activeIndex - 1 + total) % total
    if (trackIndex > 0) {
      setInstant(false)
      setTrackIndex((prev) => prev - 1)
      setActiveIndex(prevIdx)
      return
    }
    wrappingRef.current = true
    setInstant(true)
    setTrackIndex(total)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setInstant(false)
        setTrackIndex(total - 1)
        setActiveIndex(prevIdx)
        wrappingRef.current = false
      })
    })
  }

  const handleTrackAnimationComplete = () => {
    if (trackIndex >= total) {
      setInstant(true)
      setTrackIndex(trackIndex % total)
    }
  }

  return (
    <section
      id="design"
      aria-label="Architectural Details"
      className="relative bg-[#F6F3ED] pt-14 pb-10 md:pt-20 md:pb-14 lg:pt-24 lg:pb-16 overflow-hidden"
    >
      <div className="pl-6 md:pl-12 xl:pl-[max(3rem,calc((100vw-1360px)/2+3rem))]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
          {/* Left Column: Section Label, Serif Heading, Short Description & Minimal CTA */}
          <div className="lg:col-span-4 pr-6 md:pr-12 lg:pr-4 xl:pr-8">
            <span className="block text-[10px] sm:text-[11px] font-normal tracking-[0.26em] uppercase text-[#6E685F] mb-3.5">
              {currentSlide.category}
            </span>

            <div className="min-h-[185px] sm:min-h-[210px] flex flex-col justify-start">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentSlide.id}
                  initial={
                    prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0.15 : 0.42,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <h2 className="font-editorial text-[2.1rem] sm:text-[2.55rem] lg:text-[2.75rem] xl:text-[3rem] font-normal tracking-[0.01em] leading-[1.12] text-[#141311]">
                    {currentSlide.title}
                  </h2>

                  <p className="mt-4 sm:mt-5 text-sm sm:text-[15px] leading-[1.72] font-light text-[#6E685F] max-w-[38ch]">
                    {currentSlide.description}
                  </p>

                  <div className="mt-7 sm:mt-8">
                    <button
                      onClick={() => onLearnMore?.()}
                      className="group inline-flex items-center gap-3.5 bg-[#FAF8F4] border border-[#DFD8CA] px-6 py-3.5 text-[11px] font-medium tracking-[0.14em] uppercase text-[#141311] transition-all duration-300 hover:bg-[#141311] hover:text-[#FAF8F4] hover:border-[#141311] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141311] cursor-pointer"
                    >
                      <span>{currentSlide.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Large Architectural Carousel with Right-Edge Next Slide Peek */}
          <div className="lg:col-span-8">
            <div className="overflow-hidden">
              <motion.div
                className="flex w-full will-change-transform"
                animate={{ x: `-${trackIndex * SLIDE_STEP_PCT}%` }}
                transition={
                  instant || prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.72, ease: [0.22, 1, 0.36, 1] }
                }
                onAnimationComplete={handleTrackAnimationComplete}
              >
                {TRACK_SLIDES.map((slide, idx) => {
                  const logicalIdx = idx % total
                  const isCurrent = idx === trackIndex
                  const isNextPeek = idx === trackIndex + 1

                  return (
                    <div
                      key={`${slide.id}-${idx}`}
                      className="flex-none w-[85%] pr-4 sm:pr-6"
                    >
                      <div
                        onClick={isNextPeek ? handleNext : undefined}
                        role={isNextPeek ? 'button' : undefined}
                        tabIndex={isNextPeek ? 0 : undefined}
                        onKeyDown={
                          isNextPeek
                            ? (e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault()
                                  handleNext()
                                }
                              }
                            : undefined
                        }
                        aria-label={
                          isNextPeek
                            ? `View next detail: ${ARCHITECTURAL_SLIDES[logicalIdx].title}`
                            : undefined
                        }
                        className={`relative aspect-[4/3] lg:aspect-[14/10] w-full overflow-hidden bg-[#EAE5DB] ${
                          isNextPeek ? 'cursor-pointer group' : ''
                        }`}
                      >
                        <img
                          src={slide.image}
                          alt={slide.alt}
                          loading={idx < 3 ? 'eager' : 'lazy'}
                          className={`h-full w-full object-cover ${slide.objectClass} select-none transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isCurrent
                              ? 'scale-100'
                              : isNextPeek
                                ? 'scale-[1.02] group-hover:scale-105'
                                : 'scale-[1.02]'
                          }`}
                        />
                      </div>
                    </div>
                  )
                })}
              </motion.div>
            </div>

            {/* Minimal Navigation Controls Below Image (Left-Aligned with Main Image) */}
            <div className="mt-6 sm:mt-7 flex items-center gap-4 pr-6 md:pr-12">
              <button
                onClick={handlePrev}
                aria-label="Previous architectural detail"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#CFC8BB] text-[#141311] transition-colors duration-300 hover:border-[#141311] hover:bg-[#141311]/[0.04] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141311] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 stroke-[1.4]" />
              </button>

              <div
                className="flex items-center gap-4 px-1"
                role="tablist"
                aria-label="Architectural detail slides"
              >
                {ARCHITECTURAL_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex
                  return (
                    <button
                      key={slide.id}
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Slide ${idx + 1}: ${slide.title}`}
                      onClick={() => goToIndex(idx)}
                      className={`relative py-1 text-xs tracking-[0.14em] transition-colors duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#141311] cursor-pointer ${
                        isActive
                          ? 'font-medium text-[#141311]'
                          : 'font-normal text-[#8E867B] hover:text-[#141311]'
                      }`}
                    >
                      {idx + 1}
                      <span
                        className={`absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#141311] transition-transform duration-300 origin-left ${
                          isActive ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </button>
                  )
                })}
              </div>

              <button
                onClick={handleNext}
                aria-label="Next architectural detail"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#141311]/75 text-[#141311] transition-colors duration-300 hover:border-[#141311] hover:bg-[#141311]/[0.04] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141311] cursor-pointer"
              >
                <ArrowRight className="w-4 h-4 stroke-[1.4]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
