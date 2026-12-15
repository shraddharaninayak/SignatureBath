import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Bookmark, Minus, Plus, Star, X } from 'lucide-react'

export default function HotspotDrawer({
  product,
  onClose,
  onAddToBag,
  onViewDetails,
  onToggleWishlist,
  isWishlisted = false,
}) {
  const [swatchIdx, setSwatchIdx] = useState(0)
  const [qty, setQty] = useState(1)

  const swatches = product?.swatches || []
  const activeSwatch = swatches[swatchIdx]?.name || product?.finishes?.[0] || 'Signature Finish'

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-black/45 backdrop-blur-[1px] flex justify-end"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            aria-label="Featured Piece Details"
            className="w-full max-w-[420px] h-full bg-[#FFFFFF] text-[#1A1917] flex flex-col justify-between overflow-y-auto shadow-2xl"
          >
            <div>
              {/* Top Close & Wishlist Icons */}
              <div className="flex items-center justify-between px-6 pt-6 pb-4">
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close drawer"
                  className="p-1.5 text-[#1A1917] hover:opacity-65 transition-opacity cursor-pointer"
                >
                  <X className="w-5 h-5 stroke-[1.4]" />
                </button>
                <button
                  type="button"
                  onClick={() => onToggleWishlist?.(product)}
                  aria-label="Save piece"
                  className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                    isWishlisted
                      ? 'bg-[#1A1917] border-[#1A1917] text-white'
                      : 'border-[#E4E0D9] text-[#1A1917] hover:border-[#1A1917]'
                  }`}
                >
                  <Bookmark className="w-4 h-4 stroke-[1.5]" />
                </button>
              </div>

              {/* Product Image + Details */}
              <div className="px-6 pb-6 grid grid-cols-12 gap-5 items-start">
                <div className="col-span-4 aspect-square bg-[#EAE7E1] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="h-full w-full object-cover object-center"
                  />
                </div>

                <div className="col-span-8">
                  <h3 className="font-ui text-xs font-medium tracking-[0.12em] uppercase leading-snug text-[#1A1917]">
                    {product.title}
                  </h3>

                  {product.rating && (
                    <div className="mt-2 flex items-center gap-1.5 text-[11px] text-[#4A4640]">
                      <div className="flex items-center gap-0.5 text-[#1A1917]">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Star
                            key={n}
                            className="w-3 h-3 fill-[#1A1917] text-[#1A1917]"
                          />
                        ))}
                      </div>
                      <span>{product.reviews} reviews</span>
                    </div>
                  )}

                  {product.priceFormatted && (
                    <p className="mt-2.5 text-sm font-medium text-[#1A1917]">
                      {product.priceFormatted}{' '}
                      <span className="text-[11px] font-normal text-[#6B6660]">
                        INC. GST
                      </span>
                    </p>
                  )}
                </div>
              </div>

              {/* Swatches */}
              {swatches.length > 0 && (
                <div className="px-6 py-4 border-t border-[#EFEDE8]">
                  <p className="font-ui text-[10px] tracking-[0.16em] uppercase text-[#6B6660] mb-3">
                    COLOUR <span className="text-[#1A1917] ml-1">{activeSwatch}</span>
                  </p>
                  <div className="flex items-center gap-2.5">
                    {swatches.map((s, idx) => (
                      <button
                        key={s.name}
                        type="button"
                        onClick={() => setSwatchIdx(idx)}
                        aria-label={s.name}
                        className={`h-8 w-8 rounded-full border transition-all cursor-pointer ${
                          swatchIdx === idx
                            ? 'ring-1 ring-[#1A1917] ring-offset-2 border-[#1A1917]/30'
                            : 'border-[#D7D2C9] hover:scale-105'
                        }`}
                        style={{ backgroundColor: s.hex }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity & Actions (Exact LUSSO HotspotDrawer layout) */}
              <div className="px-6 py-4 border-t border-[#EFEDE8] space-y-3">
                <div className="flex items-center justify-between py-2 border-b border-[#E4E0D9]">
                  <span className="font-ui text-[10px] tracking-[0.16em] uppercase text-[#1A1917]">
                    QUANTITY
                  </span>
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="p-1 text-[#6B6660] hover:text-[#1A1917] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-xs font-medium w-4 text-center">{qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="p-1 text-[#6B6660] hover:text-[#1A1917] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onAddToBag?.(product, activeSwatch, qty)
                    onClose()
                  }}
                  className="w-full bg-[#1A1917] hover:bg-[#000000] py-3.5 font-ui text-[11px] font-medium tracking-[0.16em] uppercase text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  ADD TO BAG
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onClose()
                    onViewDetails?.(product)
                  }}
                  className="w-full border border-[#C9C3B8] hover:border-[#1A1917] py-3.5 font-ui text-[11px] font-medium tracking-[0.16em] uppercase text-[#1A1917] transition-colors cursor-pointer"
                >
                  VIEW PRODUCT
                </button>
              </div>
            </div>

            <div className="px-6 py-5 bg-[#FBFAF8] border-t border-[#E4E0D9] text-xs text-[#6B6660] leading-relaxed">
              {product.description}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
