import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import { MATERIALS_DATA } from '../data/studioData'

gsap.registerPlugin(ScrollTrigger)

export default function MaterialsSection({ onLearnMore }) {
  const [selectedSwatch, setSelectedSwatch] = useState(0)
  const sectionRef = useRef(null)
  const leftCardRef = useRef(null)
  const rightCardRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        leftCardRef.current,
        { y: 36 },
        {
          y: -16,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )

      gsap.fromTo(
        rightCardRef.current,
        { y: 60 },
        {
          y: -26,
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
    <section
      id="design"
      ref={sectionRef}
      className="relative bg-[#F6F3ED] py-20 md:py-28 lg:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-12">
        {/* Header Row matching frames 015-016 */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 md:mb-16">
          <div>
            <span className="block text-[10px] tracking-[0.26em] uppercase text-[#6E685F] mb-2">
              {MATERIALS_DATA.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] tracking-[0.07em] text-[#141311] uppercase font-normal leading-[1.14]">
              {MATERIALS_DATA.titleLine1}
              <br />
              {MATERIALS_DATA.titleLine2}
            </h2>
          </div>

          <button
            onClick={onLearnMore}
            className="editorial-link text-[#141311] self-start sm:self-end pb-1 cursor-pointer"
          >
            <span>Learn More</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Asymmetric 2-Column Editorial Image Composition */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column (Slightly inset / offset vertically like frame 016) */}
          <div ref={leftCardRef} className="md:col-span-5 md:mt-16">
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden bg-[#EAE5DB] shadow-[0_20px_50px_-20px_rgba(20,18,15,0.18)]"
            >
              <div className="aspect-[4/4.3] overflow-hidden">
                <img
                  src={MATERIALS_DATA.leftImage}
                  alt={MATERIALS_DATA.leftTitle}
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/70 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                <p className="font-display text-sm tracking-[0.14em] uppercase text-white">
                  {MATERIALS_DATA.leftTitle}
                </p>
                <p className="mt-1 text-xs text-white/80 font-light">
                  {MATERIALS_DATA.leftDetail}
                </p>
              </div>
            </motion.div>

            {/* Interactive Material Finish Swatches */}
            <div className="mt-7 pt-5 border-t border-[#DFD8CA]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] tracking-[0.22em] uppercase text-[#6E685F]">
                  Curated Surface Palette
                </span>
                <span className="text-[11px] font-medium tracking-[0.06em] text-[#141311]">
                  {MATERIALS_DATA.swatches[selectedSwatch].name} —{' '}
                  <span className="text-[#6E685F] font-normal">
                    {MATERIALS_DATA.swatches[selectedSwatch].note}
                  </span>
                </span>
              </div>
              <div className="flex items-center gap-3">
                {MATERIALS_DATA.swatches.map((swatch, idx) => (
                  <button
                    key={swatch.name}
                    onClick={() => setSelectedSwatch(idx)}
                    aria-label={swatch.name}
                    className={`h-7 w-7 rounded-full border transition-all duration-300 cursor-pointer ${
                      selectedSwatch === idx
                        ? 'scale-110 ring-2 ring-[#141311] ring-offset-2 ring-offset-[#F6F3ED] border-black/20'
                        : 'border-black/15 hover:scale-105'
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (Larger vertical architectural frame) */}
          <div ref={rightCardRef} className="md:col-span-7">
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden bg-[#EAE5DB] shadow-[0_24px_60px_-20px_rgba(20,18,15,0.2)]"
            >
              <div className="aspect-[4/4.6] sm:aspect-[16/15] overflow-hidden">
                <img
                  src={MATERIALS_DATA.rightImage}
                  alt={MATERIALS_DATA.rightTitle}
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/70 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                <p className="font-display text-base tracking-[0.14em] uppercase text-white">
                  {MATERIALS_DATA.rightTitle}
                </p>
                <p className="mt-1 text-xs text-white/85 font-light max-w-md">
                  {MATERIALS_DATA.rightDetail}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
