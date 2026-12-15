import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, X } from 'lucide-react'

export default function ProductModal({
  product,
  onClose,
  onInquire,
  onAddToBag,
}) {
  const [selectedFinish, setSelectedFinish] = useState(null)
  const activeFinish =
    selectedFinish || product?.finishes?.[0] || 'Signature Finish'

  const handleClose = () => {
    setSelectedFinish(null)
    onClose?.()
  }

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/65 backdrop-blur-xs p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-[#FBFAF8] text-[#1A1917] shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close specification"
              className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#1A1917] border border-[#E4E0D9] hover:bg-[#1A1917] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="md:col-span-6 bg-[#EAE7E1] aspect-square md:aspect-auto">
              <img
                src={product.image}
                alt={product.title}
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="md:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <span className="block font-ui text-[10px] tracking-[0.2em] uppercase text-[#6B6660] mb-2">
                  {product.category || 'Signature Collection'}
                </span>
                <h3 className="font-ui text-lg sm:text-xl font-medium tracking-[0.12em] uppercase text-[#1A1917]">
                  {product.title}
                </h3>

                {product.priceFormatted && (
                  <p className="mt-2 text-sm font-medium text-[#1A1917]">
                    {product.priceFormatted}{' '}
                    <span className="text-[11px] font-normal text-[#6B6660]">
                      INC. GST
                    </span>
                  </p>
                )}

                <div className="my-5 h-[1px] w-14 bg-[#1A1917]/30" />

                <p className="text-xs sm:text-sm leading-relaxed text-[#4A4640]">
                  {product.description}
                </p>

                <div className="mt-6 space-y-3 text-xs border-t border-[#E4E0D9] pt-5">
                  {product.dimensions && (
                    <div className="flex justify-between gap-4">
                      <span className="font-ui text-[10px] uppercase tracking-[0.14em] text-[#6B6660]">
                        Dimensions
                      </span>
                      <span className="font-medium text-[#1A1917] text-right">
                        {product.dimensions}
                      </span>
                    </div>
                  )}
                  {product.material && (
                    <div className="flex justify-between gap-4">
                      <span className="font-ui text-[10px] uppercase tracking-[0.14em] text-[#6B6660]">
                        Material
                      </span>
                      <span className="font-medium text-[#1A1917] text-right">
                        {product.material}
                      </span>
                    </div>
                  )}
                </div>

                {product.finishes && (
                  <div className="mt-5">
                    <span className="block font-ui text-[10px] uppercase tracking-[0.14em] text-[#6B6660] mb-2.5">
                      Select Finish
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {product.finishes.map((f) => {
                        const isSelected = activeFinish === f
                        return (
                          <button
                            key={f}
                            type="button"
                            onClick={() => setSelectedFinish(f)}
                            className={`border px-3 py-1.5 text-[11px] transition-colors cursor-pointer ${
                              isSelected
                                ? 'border-[#1A1917] bg-[#1A1917] text-white'
                                : 'border-[#D7D2C9] bg-white text-[#1A1917] hover:border-[#1A1917]'
                            }`}
                          >
                            {f}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-8 pt-4 space-y-2.5">
                {onAddToBag && (
                  <button
                    type="button"
                    onClick={() => {
                      onAddToBag(product, activeFinish, 1)
                      handleClose()
                    }}
                    className="w-full bg-[#1A1917] hover:bg-[#000000] px-7 py-3.5 font-ui text-[10px] font-medium tracking-[0.18em] uppercase text-white transition-colors cursor-pointer"
                  >
                    Add To Selection Bag
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    const title = product.title
                    handleClose()
                    onInquire?.(title)
                  }}
                  className="group w-full inline-flex items-center justify-center gap-3 border border-[#1A1917] px-7 py-3.5 font-ui text-[10px] font-medium tracking-[0.18em] uppercase text-[#1A1917] hover:bg-[#1A1917] hover:text-white transition-colors cursor-pointer"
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
