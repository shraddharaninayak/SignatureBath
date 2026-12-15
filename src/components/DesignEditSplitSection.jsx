import { ArrowRight } from 'lucide-react'
import { DESIGN_EDIT_IMAGE, PARTNER_STUDIOS } from '../data/studioData'

export default function DesignEditSplitSection({ onExploreEdit }) {
  return (
    <section
      id="design-edit"
      aria-label="The Design Edit and Trusted Partners"
      className="bg-[#FBFAF8] py-4 sm:py-6"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-center">
          {/* Left Half: Full-Bleed Architectural Sanctuary Feature */}
          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={onExploreEdit}
              className="group relative block aspect-[16/10] sm:aspect-[16/11] w-full overflow-hidden bg-[#1A1917] text-left cursor-pointer focus:outline-none"
            >
              <img
                src={DESIGN_EDIT_IMAGE}
                alt="Coastal travertine bath sanctuary overlooking the ocean horizon"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 via-black/25 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-8 flex items-end justify-between gap-4">
                <div>
                  <span className="block font-ui text-[10px] font-medium tracking-[0.16em] uppercase text-white/90">
                    The Design Edit
                  </span>
                  <h3 className="mt-1 font-ui text-sm sm:text-base font-medium tracking-[0.14em] uppercase text-white">
                    Coastal Sanctuary Suites
                  </h3>
                </div>
                <ArrowRight className="w-5 h-5 text-white stroke-[1.4] flex-shrink-0 transition-transform duration-300 group-hover:translate-x-1.5" />
              </div>
            </button>
          </div>

          {/* Right Half: Trusted By 3x2 Monochrome Architectural Studio Grid */}
          <div className="lg:col-span-6 py-4 sm:py-8 lg:px-12 text-center">
            <h2 className="font-ui text-[11px] font-medium tracking-[0.16em] uppercase text-[#1A1917] mb-8 sm:mb-10">
              Trusted By
            </h2>

            <div className="grid grid-cols-3 gap-x-4 gap-y-8 sm:gap-x-8 sm:gap-y-10 items-center">
              {PARTNER_STUDIOS.map((partner) => (
                <div
                  key={partner.name}
                  className="px-1 flex items-center justify-center min-h-[42px]"
                >
                  <span
                    className={`font-ui text-[10px] sm:text-xs uppercase text-[#1A1917]/85 leading-snug ${partner.style}`}
                  >
                    {partner.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
