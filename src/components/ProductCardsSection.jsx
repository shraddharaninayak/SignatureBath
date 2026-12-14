import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight, Plus } from 'lucide-react'

import materialsBrass from '../assets/studio/materials-brass.jpg'
import showerExperience from '../assets/studio/shower-experience.jpg'
import craftWashbasinVanity from '../assets/studio/craft-washbasin-vanity.jpg'
import craftBrassFaucet from '../assets/studio/craft-brass-faucet.jpg'
import craftMirrorLighting from '../assets/studio/craft-mirror-lighting.jpg'
import craftTowelHardware from '../assets/studio/craft-towel-hardware.jpg'
import craftSoapAccessories from '../assets/studio/craft-soap-accessories.jpg'
import craftStoneSamples from '../assets/studio/craft-stone-samples.jpg'
import craftVanityStorage from '../assets/studio/craft-vanity-storage.jpg'
import craftCeramicSanitaryware from '../assets/studio/craft-ceramic-sanitaryware.jpg'

const MATERIAL_GALLERY_ITEMS = [
  {
    id: 'travertine-washbasin-vanity',
    title: 'Carved Travertine Basin & Vanity',
    category: 'Washbasins & Vanities',
    materialTag: 'Travertine & Walnut',
    finishNote: 'Floating Vanity',
    image: craftWashbasinVanity,
    material: 'Honed Roman Travertine & Fluted American Walnut',
    dimensions: '1200 × 520 × 480 mm',
    description:
      'Sculpted oval travertine countertop vessel resting atop a monolithic stone slab and custom fluted walnut soft-close cabinetry.',
    finishes: ['Roman Travertine', 'Fluted Walnut', 'Champagne Brass'],
  },
  {
    id: 'knurled-brass-basin-mixer',
    title: 'Knurled Wall-Mounted Basin Mixer',
    category: 'Faucets & Taps',
    materialTag: 'Knurled Brass',
    finishNote: 'PVD Satin Gold',
    image: craftBrassFaucet,
    material: 'Solid Architectural Brass with Diamond-Knurled Control',
    dimensions: '210 mm Projection • Concealed Valve',
    description:
      'Minimalist wall-mounted basin spout paired with a precision-knurled progressive mixer dial for tactile temperature control.',
    finishes: ['Champagne Brass', 'Brushed Nickel', 'Gunmetal Bronze'],
  },
  {
    id: 'backlit-arch-mirror-sconce',
    title: 'Arched Halo Mirror & Alabaster Sconce',
    category: 'Mirrors & Lighting',
    materialTag: 'Alabaster & Brass',
    finishNote: '2700K Halo Glow',
    image: craftMirrorLighting,
    material: 'Brushed Brass Frame, Low-Iron Glass & Fluted Alabaster',
    dimensions: '1100 × 650 mm Mirror • 420 mm Sconce',
    description:
      'Warm concealed LED perimeter mirror illumination paired with hand-carved fluted alabaster glass wall lighting.',
    finishes: ['Champagne Brass', 'Honed Alabaster', 'Aged Bronze'],
  },
  {
    id: 'heated-brass-towel-rail',
    title: 'Heated Brass Towel Rail & Hook',
    category: 'Accessories & Hardware',
    materialTag: 'Heated Brass Rail',
    finishNote: 'Waffle Linen',
    image: craftTowelHardware,
    material: 'Solid Brushed Champagne Brass Hydronic/Electric Rail',
    dimensions: '780 × 540 × 95 mm',
    description:
      'Architectural ladder towel warmer and matching solid brass robe hook engineered for subtle radiant warmth and clean wall lines.',
    finishes: ['Champagne Brass', 'Brushed Steel', 'Matte Obsidian'],
  },
  {
    id: 'travertine-soap-accessories',
    title: 'Travertine Tray & Apothecary Set',
    category: 'Vanity Accessories',
    materialTag: 'Amber Glass & Stone',
    finishNote: 'Brass Pump',
    image: craftSoapAccessories,
    material: 'Hand-Milled Travertine, Amber Glass & Olive Wood',
    dimensions: '320 × 180 × 28 mm Tray',
    description:
      'Refillable dark amber apothecary dispensers fitted with weighted brushed brass pumps alongside carved natural travertine vessels.',
    finishes: ['Cream Travertine', 'Amber Glass', 'Satin Brass'],
  },
  {
    id: 'architectural-stone-samples',
    title: 'Marble, Slate & Metal Swatch Library',
    category: 'Materials & Finishes',
    materialTag: 'Stone & Metal',
    finishNote: 'Studio Palette',
    image: craftStoneSamples,
    material: 'Roman Travertine, Calacatta Gold, Cleft Slate & PVD Metals',
    dimensions: 'Bespoke Suite Material Curation',
    description:
      'Curated architectural slab and hardware pairings combining natural stone porosity, bookmatched veining, and tactile metal finishes.',
    finishes: ['Calacatta Gold', 'Cleft Slate', 'Knurled Brass'],
  },
  {
    id: 'recessed-travertine-storage',
    title: 'Illuminated Travertine Niche & Cabinetry',
    category: 'Storage & Fittings',
    materialTag: 'Backlit Storage',
    finishNote: 'Fluted Oak',
    image: craftVanityStorage,
    material: 'Honed Travertine Masonry, Brushed Bronze & Fluted Oak',
    dimensions: 'Custom Architectural Wall Integration',
    description:
      'Recessed warm LED-lit travertine shelving with ultra-slim bronze ledges and bespoke fluted timber storage below.',
    finishes: ['Honed Travertine', 'Brushed Bronze', 'Natural Oak'],
  },
  {
    id: 'floor-standing-gooseneck-mixer',
    title: 'Freestanding Gooseneck Mixer',
    category: 'Architectural Tapware',
    materialTag: 'Brushed Brass',
    finishNote: 'Floor-Standing',
    image: materialsBrass,
    material: 'Solid Architectural Brass with Multi-Layer PVD Finish',
    dimensions: '960 mm Height • Hand Shower Included',
    description:
      'Sculpted floor-standing gooseneck tapware featuring a matching micro-perforated hand shower and progressive lever.',
    finishes: ['Champagne Brass', 'Brushed Nickel', 'Gunmetal Bronze'],
  },
  {
    id: 'calacatta-rainfall-wetroom',
    title: 'Calacatta Marble Rainfall Wet Room',
    category: 'Architectural Showers',
    materialTag: 'Calacatta Marble',
    finishNote: 'Matte Obsidian',
    image: showerExperience,
    material: 'Bookmatched Veined Marble & Powder-Coated Brass',
    dimensions: 'Custom Architectural Walk-In Suite',
    description:
      'Floor-to-ceiling warm marble matched with recessed matte-black rainfall plates, six side body jets, and linear drainage.',
    finishes: ['Warm Calacatta', 'Matte Black Brass', 'Linear Steel'],
  },
  {
    id: 'wall-hung-ceramic-flush-plate',
    title: 'Rimless Ceramic & Brass Flush Plate',
    category: 'Sanitaryware & Plates',
    materialTag: 'Vitreous Ceramic',
    finishNote: 'Brass Actuator',
    image: craftCeramicSanitaryware,
    material: 'Matte Alabaster Vitreous Ceramic & Solid Brass Plate',
    dimensions: '540 × 365 × 350 mm',
    description:
      'Concealed-cistern rimless wall-hung ceramic sanitaryware paired with a precision-milled brushed champagne brass dual-flush plate.',
    finishes: ['Alabaster Matte', 'Champagne Brass', 'Roman Travertine'],
  },
]

function getResponsiveLayout() {
  if (typeof window === 'undefined') return { visible: 5, widthPct: 20 }
  if (window.innerWidth >= 1024) return { visible: 5, widthPct: 20 }
  if (window.innerWidth >= 640) return { visible: 3, widthPct: 100 / 3 }
  return { visible: 1, widthPct: 76 }
}

export default function ProductCardsSection({ onSelectProduct }) {
  const [layout, setLayout] = useState(getResponsiveLayout)
  const [offset, setOffset] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  const total = MATERIAL_GALLERY_ITEMS.length
  const maxOffset = Math.max(0, total - layout.visible)

  useEffect(() => {
    const onResize = () => {
      const next = getResponsiveLayout()
      setLayout(next)
      setOffset((prev) => Math.min(prev, Math.max(0, total - next.visible)))
    }
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [total])

  const stepSize = layout.visible >= 3 ? 3 : 1
  const canPrev = offset > 0
  const canNext = offset < maxOffset

  const handlePrev = () => {
    setOffset((prev) => Math.max(0, prev - stepSize))
  }

  const handleNext = () => {
    setOffset((prev) => Math.min(maxOffset, prev + stepSize))
  }

  const scrollToArchitecturalDetails = () => {
    const el = document.querySelector('#design')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    } else {
      onSelectProduct?.(MATERIAL_GALLERY_ITEMS[0])
    }
  }

  const renderTile = (item, idx) => (
    <button
      type="button"
      onClick={() => onSelectProduct?.(item)}
      aria-label={`Inspect ${item.title}`}
      className="group relative block aspect-square w-full overflow-hidden bg-[#EAE5DB] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141311] cursor-pointer"
    >
      <img
        src={item.image}
        alt={item.title}
        loading={idx < 5 ? 'eager' : 'lazy'}
        className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-107"
      />

      {/* Frosted Ivory Hover Overlay Inspired by the Reference */}
      <div className="absolute inset-0 flex flex-col items-center justify-between bg-[#F6F3ED]/78 backdrop-blur-[2px] p-4 text-center opacity-0 transition-opacity duration-350 ease-out group-hover:opacity-100 group-focus-visible:opacity-100">
        <span className="mt-2 text-[10px] font-medium tracking-[0.2em] uppercase text-[#141311]">
          View Material
        </span>

        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#141311]/75 text-[#141311] transition-transform duration-300 group-hover:scale-105">
          <Plus className="w-4 h-4 stroke-[1.5]" />
        </span>

        <div className="mb-1">
          <p className="text-[11px] font-medium tracking-[0.08em] text-[#141311]">
            {item.materialTag}
          </p>
          <p className="mt-0.5 text-[10px] tracking-[0.12em] uppercase text-[#6E685F]">
            {item.finishNote}
          </p>
        </div>
      </div>
    </button>
  )

  return (
    <section
      aria-label="Materials and Craftsmanship"
      className="relative bg-[#F6F3ED] pt-8 pb-10 md:pt-12 md:pb-14 lg:pt-14 lg:pb-16 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Centered Editorial Header Matching Reference */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center mb-8 md:mb-10 px-2"
        >
          <h2 className="font-editorial text-[2.15rem] sm:text-[2.65rem] lg:text-[3rem] font-normal tracking-[0.015em] leading-[1.12] text-[#141311]">
            Materials &amp; Craftsmanship
          </h2>

          <p className="mt-3.5 text-sm sm:text-[15px] font-light leading-[1.65] text-[#6E685F]">
            Explore sculpted stone resin, brushed champagne brass, natural
            travertine, and fine ceramic textures crafted for timeless bath
            architecture.
          </p>

          <button
            type="button"
            onClick={scrollToArchitecturalDetails}
            className="mt-4 inline-flex items-center gap-2 text-xs font-normal tracking-[0.06em] text-[#141311] transition-opacity duration-300 hover:opacity-65 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#141311] cursor-pointer group"
          >
            <span>Explore material specifications</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </motion.div>

        {/* Horizontal 5-Tile Gallery Strip OR Expanded Material Grid */}
        <AnimatePresence mode="wait" initial={false}>
          {!expanded ? (
            <motion.div
              key="carousel-strip"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="overflow-hidden">
                <motion.div
                  className="flex w-full will-change-transform"
                  animate={{ x: `-${offset * layout.widthPct}%` }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.72, ease: [0.22, 1, 0.36, 1] }
                  }
                >
                  {MATERIAL_GALLERY_ITEMS.map((item, idx) => (
                    <div
                      key={item.id}
                      style={{ width: `${layout.widthPct}%` }}
                      className="flex-none px-1.5 sm:px-2"
                    >
                      {renderTile(item, idx)}
                    </div>
                  ))}
                </motion.div>
              </div>

              {/* Left Circular Arrow Control */}
              {canPrev && (
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous materials"
                  className="flex absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#141311] shadow-[0_6px_20px_rgba(20,18,15,0.16)] border border-[#E5DFD3] transition-all duration-300 hover:scale-105 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141311] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4 stroke-[1.6]" />
                </button>
              )}

              {/* Right Circular Arrow Control */}
              {canNext && (
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next materials"
                  className="flex absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#141311] shadow-[0_6px_20px_rgba(20,18,15,0.16)] border border-[#E5DFD3] transition-all duration-300 hover:scale-105 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141311] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4 stroke-[1.6]" />
                </button>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="expanded-grid"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 px-1.5 sm:px-2"
            >
              {MATERIAL_GALLERY_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: prefersReducedMotion ? 0 : Math.min(idx * 0.035, 0.25),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {renderTile(item, idx)}
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Centered CTA Matching Reference */}
        <div className="mt-7 sm:mt-9 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="group inline-flex items-center gap-2.5 bg-[#ECE7DE]/90 border border-[#DDD5C7] px-6 py-3 text-xs font-normal tracking-[0.08em] text-[#141311] transition-all duration-300 hover:bg-[#141311] hover:text-[#FAF8F4] hover:border-[#141311] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141311] cursor-pointer"
          >
            <span>
              {expanded ? 'Show gallery strip' : 'Discover more finishes'}
            </span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  )
}
