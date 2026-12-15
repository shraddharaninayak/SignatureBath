import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { SHOP_CATEGORIES } from '../data/studioData'

export default function CategoryCarousel({ onSelectProduct }) {
  const scrollRef = useRef(null)

  const scrollTrack = (direction) => {
    const el = scrollRef.current
    if (!el) return
    const delta = Math.max(260, el.clientWidth * 0.55) * direction
    el.scrollBy({ left: delta, behavior: 'smooth' })
  }

  return (
    <section
      id="categories"
      aria-label="Shop by Category"
      className="relative bg-[#FBFAF8] pt-10 pb-8 sm:pt-12 sm:pb-10"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-10">
        <h2 className="text-center font-ui text-xs sm:text-[13px] font-medium tracking-[0.16em] uppercase text-[#1A1917] mb-7 sm:mb-8">
          Shop By Category
        </h2>

        <div className="relative">
          {/* Left Circular Scroll Arrow */}
          <button
            type="button"
            onClick={() => scrollTrack(-1)}
            aria-label="Scroll categories left"
            className="hidden sm:flex absolute left-1 top-[41%] -translate-y-1/2 z-20 h-9 w-9 items-center justify-center rounded-full bg-white text-[#1A1917] shadow-[0_4px_14px_rgba(26,25,23,0.14)] border border-[#E4E0D9] hover:scale-105 transition-transform cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 stroke-[1.5]" />
          </button>

          {/* Horizontal Scroll Track */}
          <div
            ref={scrollRef}
            className="flex gap-3 sm:gap-3.5 overflow-x-auto no-scrollbar scroll-smooth"
          >
            {SHOP_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectProduct?.(cat.product)}
                className="group flex-none w-[29%] sm:w-[19%] md:w-[14.2%] lg:w-[11.7%] text-center cursor-pointer focus:outline-none"
              >
                <div className="aspect-[4/4.6] w-full overflow-hidden bg-[#EAE7E1]">
                  <img
                    src={cat.image}
                    alt={cat.label}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <span className="mt-3 block font-ui text-[10px] sm:text-[10.5px] font-medium tracking-[0.14em] uppercase text-[#1A1917] group-hover:opacity-65 transition-opacity">
                  {cat.label}
                </span>
              </button>
            ))}
          </div>

          {/* Right Circular Scroll Arrow */}
          <button
            type="button"
            onClick={() => scrollTrack(1)}
            aria-label="Scroll categories right"
            className="flex absolute right-1 top-[41%] -translate-y-1/2 z-20 h-9 w-9 items-center justify-center rounded-full bg-white text-[#1A1917] shadow-[0_4px_14px_rgba(26,25,23,0.14)] border border-[#E4E0D9] hover:scale-105 transition-transform cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 stroke-[1.5]" />
          </button>
        </div>
      </div>
    </section>
  )
}
