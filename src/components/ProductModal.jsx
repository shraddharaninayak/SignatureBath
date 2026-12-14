import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, X } from 'lucide-react'

export default function ProductModal({ product, onClose, onInquire }) {
  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-[#F6F3ED] text-[#141311] shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12"
          >
            <button
              onClick={onClose}
              aria-label="Close specification"
              className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#141311] hover:bg-[#141311] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="md:col-span-6 bg-[#EAE5DB] aspect-square md:aspect-auto">
              <img
                src={product.image}
                alt={product.title}
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="md:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <span className="block text-[10px] tracking-[0.26em] uppercase text-[#6E685F] mb-2">
                  {product.category || product.eyebrow || 'Signature Collection'}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl tracking-[0.08em] uppercase text-[#141311]">
                  {product.title}
                </h3>

                <div className="my-5 h-[1px] w-16 bg-[#B89B72]" />

                <p className="text-sm leading-relaxed text-[#4A453E] font-light">
                  {product.description}
                </p>

                <div className="mt-6 space-y-3 text-xs border-t border-[#E2DBD0] pt-5">
                  {product.dimensions && (
                    <div className="flex justify-between gap-4">
                      <span className="uppercase tracking-[0.16em] text-[#6E685F]">
                        Dimensions
                      </span>
                      <span className="font-medium text-[#141311]">{product.dimensions}</span>
                    </div>
                  )}
                  {product.material && (
                    <div className="flex justify-between gap-4">
                      <span className="uppercase tracking-[0.16em] text-[#6E685F]">
                        Material
                      </span>
                      <span className="font-medium text-[#141311] text-right">
                        {product.material}
                      </span>
                    </div>
                  )}
                  {product.specs && (
                    <div className="flex justify-between gap-4">
                      <span className="uppercase tracking-[0.16em] text-[#6E685F]">
                        Highlights
                      </span>
                      <span className="font-medium text-[#141311] text-right">
                        {product.specs}
                      </span>
                    </div>
                  )}
                </div>

                {product.finishes && (
                  <div className="mt-5">
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-[#6E685F] mb-2">
                      Available Finishes
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {product.finishes.map((f) => (
                        <span
                          key={f}
                          className="border border-[#D7CFC1] bg-white/70 px-3 py-1 text-[11px] text-[#141311]"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-8 pt-4">
                <button
                  onClick={() => {
                    onClose()
                    onInquire(product.title)
                  }}
                  className="group w-full inline-flex items-center justify-center gap-3 bg-[#141311] px-7 py-3.5 text-[10px] tracking-[0.22em] uppercase text-[#FAF8F4] hover:bg-[#2C2925] transition-colors cursor-pointer"
                >
                  <span>Request Private Viewing</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
