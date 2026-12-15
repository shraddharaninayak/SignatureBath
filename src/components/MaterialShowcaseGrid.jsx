import { motion, useReducedMotion } from 'framer-motion'
import { MATERIAL_TRIO_ROWS } from '../data/studioData'

export default function MaterialShowcaseGrid({ onSelectProduct }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="materials"
      aria-label="Material and Finish Collections"
      className="bg-[#FBFAF8] py-4 sm:py-6"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-10 space-y-4">
        {MATERIAL_TRIO_ROWS.map((row, rowIdx) => (
          <div
            key={`row-${rowIdx}`}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {row.map((card, colIdx) => (
              <motion.article
                key={card.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: prefersReducedMotion ? 0 : colIdx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => onSelectProduct?.(card.product)}
                className="group relative aspect-square w-full overflow-hidden bg-[#EAE7E1] cursor-pointer"
              >
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />

                {/* Bottom Gradient Scrim Matching LUSSO Trio Cards */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-black/72 via-black/32 to-transparent"
                />

                {/* Centered Bottom Overlay */}
                <div className="absolute inset-x-0 bottom-0 z-10 px-6 pb-8 pt-6 text-center flex flex-col items-center">
                  {card.eyebrow && (
                    <span className="font-ui text-[9px] tracking-[0.2em] uppercase text-white/85 mb-1">
                      {card.eyebrow}
                    </span>
                  )}

                  <h3 className="font-ui text-lg sm:text-xl font-medium tracking-[0.14em] uppercase text-white">
                    {card.title}
                  </h3>

                  <p className="mt-2.5 max-w-[36ch] font-ui text-[9.5px] sm:text-[10px] font-normal tracking-[0.1em] uppercase leading-[1.6] text-white/90">
                    {card.description}
                  </p>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      onSelectProduct?.(card.product)
                    }}
                    className="mt-5 inline-flex items-center justify-center bg-[#FFFFFF] px-6 py-2.5 font-ui text-[10px] font-medium tracking-[0.16em] uppercase text-[#1A1917] transition-colors duration-250 hover:bg-[#F2F0EA] cursor-pointer"
                  >
                    {card.cta}
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
