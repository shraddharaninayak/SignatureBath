import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, Trash2, X } from 'lucide-react'

export default function SelectionBagDrawer({
  open,
  mode = 'bag', // 'bag' | 'wishlist'
  bagItems = [],
  wishlistItems = [],
  onClose,
  onUpdateQty,
  onRemoveBagItem,
  onAddWishlistToBag,
  onRemoveWishlistItem,
  onRequestConsultation,
}) {
  const isBag = mode === 'bag'
  const subtotal = bagItems.reduce(
    (sum, item) => sum + (item.price || 0) * (item.qty || 1),
    0
  )

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[82] bg-black/50 backdrop-blur-[1px] flex justify-end"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            aria-label={isBag ? 'Your Selection Bag' : 'Saved Studio Pieces'}
            className="w-full max-w-[420px] h-full bg-[#FBFAF8] text-[#1A1917] flex flex-col justify-between shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#E4E0D9]">
              <h3 className="font-ui text-xs font-medium tracking-[0.16em] uppercase">
                {isBag
                  ? `Selection Bag (${bagItems.reduce((a, b) => a + b.qty, 0)})`
                  : `Saved Ideabook (${wishlistItems.length})`}
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close drawer"
                className="p-1 text-[#1A1917] hover:opacity-65 cursor-pointer"
              >
                <X className="w-5 h-5 stroke-[1.4]" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {isBag ? (
                bagItems.length === 0 ? (
                  <p className="text-sm text-[#6B6660] py-12 text-center">
                    Your studio selection bag is currently empty. Add pieces from
                    the hero hotspots or studio lookbook to request a bespoke quote.
                  </p>
                ) : (
                  bagItems.map((item) => (
                    <div
                      key={`${item.id}-${item.selectedFinish}`}
                      className="flex gap-4 pb-5 border-b border-[#E4E0D9]"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-20 h-20 object-cover bg-[#EAE7E1] flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-ui text-[11px] font-medium tracking-[0.08em] uppercase text-[#1A1917] leading-snug">
                          {item.title}
                        </p>
                        <p className="mt-1 text-[11px] text-[#6B6660]">
                          {item.selectedFinish}
                        </p>
                        <p className="mt-1 text-xs font-medium text-[#1A1917]">
                          {item.priceFormatted || 'Showroom Price on Request'}
                        </p>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#C9C3B8]">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQty?.(
                                  item.id,
                                  item.selectedFinish,
                                  item.qty - 1
                                )
                              }
                              aria-label="Decrease quantity"
                              className="px-2 py-1 text-[#4A4640] hover:text-[#1A1917] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2.5 text-xs">{item.qty}</span>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQty?.(
                                  item.id,
                                  item.selectedFinish,
                                  item.qty + 1
                                )
                              }
                              aria-label="Increase quantity"
                              className="px-2 py-1 text-[#4A4640] hover:text-[#1A1917] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              onRemoveBagItem?.(item.id, item.selectedFinish)
                            }
                            aria-label="Remove item"
                            className="p-1 text-[#6B6660] hover:text-[#1A1917] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )
              ) : wishlistItems.length === 0 ? (
                <p className="text-sm text-[#6B6660] py-12 text-center">
                  Save pieces to your studio ideabook while exploring the homepage.
                </p>
              ) : (
                wishlistItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 pb-5 border-b border-[#E4E0D9]"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-20 h-20 object-cover bg-[#EAE7E1] flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-ui text-[11px] font-medium tracking-[0.08em] uppercase text-[#1A1917]">
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs text-[#6B6660]">
                        {item.priceFormatted}
                      </p>
                      <div className="mt-3 flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => onAddWishlistToBag?.(item)}
                          className="bg-[#1A1917] px-3.5 py-2 font-ui text-[10px] tracking-[0.14em] uppercase text-white cursor-pointer"
                        >
                          Add to Bag
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveWishlistItem?.(item.id)}
                          className="text-[11px] text-[#6B6660] hover:text-[#1A1917] underline cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer CTA */}
            {isBag && bagItems.length > 0 && (
              <div className="p-6 border-t border-[#E4E0D9] bg-white space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-ui text-[11px] tracking-[0.14em] uppercase text-[#6B6660]">
                    Estimated Total
                  </span>
                  <span className="font-medium text-[#1A1917]">
                    ₹{subtotal.toLocaleString('en-IN')}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const summary = bagItems
                      .map((i) => `${i.title} (${i.selectedFinish}) ×${i.qty}`)
                      .join(', ')
                    onClose()
                    onRequestConsultation?.(summary)
                  }}
                  className="w-full bg-[#1A1917] hover:bg-black py-4 font-ui text-[11px] font-medium tracking-[0.16em] uppercase text-white transition-colors cursor-pointer"
                >
                  Request Studio Quote
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
