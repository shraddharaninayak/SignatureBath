import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import signatureLogo from '../assets/signature-logo.png'

const NAV_ITEMS = [
  { label: 'COLLECTIONS', target: '#collections' },
  { label: 'DESIGN', target: '#design' },
  { label: 'OUR STORY', target: '#story' },
  { label: 'CONTACT', target: '#contact' },
]

export default function Header({ onNavigate, onInquire }) {
  const [scrolled, setScrolled] = useState(false)
  const [overLight, setOverLight] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const updateHeaderTone = () => {
      setScrolled(window.scrollY > 48)
      const regions = document.querySelectorAll('main section, footer')
      let lightBg = false
      for (const el of regions) {
        const rect = el.getBoundingClientRect()
        if (rect.top <= 44 && rect.bottom > 44) {
          const bg = getComputedStyle(el).backgroundColor
          const m = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/)
          if (m) {
            const lum = 0.299 * +m[1] + 0.587 * +m[2] + 0.114 * +m[3]
            lightBg = lum > 160
          }
        }
      }
      setOverLight(lightBg)
    }
    updateHeaderTone()
    window.addEventListener('scroll', updateHeaderTone, { passive: true })
    window.addEventListener('resize', updateHeaderTone, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateHeaderTone)
      window.removeEventListener('resize', updateHeaderTone)
    }
  }, [])

  const handleLinkClick = (target) => {
    setMobileOpen(false)
    onNavigate(target)
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-transparent transition-all duration-300 ${
          scrolled ? 'py-3' : 'py-3.5'
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 md:px-12">
          {/* Brand Logo */}
          <button
            onClick={() => handleLinkClick('#hero')}
            aria-label="The Signature Bath Studio home"
            className="text-left group focus:outline-none cursor-pointer flex-shrink-0"
          >
            <img
              src={signatureLogo}
              alt="The Signature Bath Studio"
              className={`h-15 sm:h-15 md:h-16 w-auto object-contain select-none transition-all duration-300 ${
                overLight
                  ? 'drop-shadow-[0_1px_4px_rgba(20,19,17,0.88)]'
                  : 'drop-shadow-[0_1px_6px_rgba(0,0,0,0.55)]'
              }`}
            />
          </button>

          {/* Center Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-10">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.target}
                onClick={() => handleLinkClick(item.target)}
                className={`relative text-[11px] tracking-[0.22em] uppercase transition-colors cursor-pointer py-1 group ${
                  overLight
                    ? 'text-[#141311] hover:text-black'
                    : 'text-[#FAF8F4]/95 hover:text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.55)]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-0 h-[1px] w-0 transition-all duration-300 group-hover:w-full ${
                    overLight ? 'bg-[#141311]' : 'bg-[#FAF8F4]'
                  }`}
                />
              </button>
            ))}
          </nav>

          {/* Right CTA & Mobile Trigger */}
          <div className="flex items-center gap-4">
            <button
              onClick={onInquire}
              className={`hidden sm:inline-flex items-center justify-center border px-5 py-2.5 text-[10px] tracking-[0.22em] uppercase transition-all duration-300 cursor-pointer ${
                overLight
                  ? 'border-[#141311]/75 text-[#141311] hover:bg-[#141311] hover:text-[#FAF8F4] hover:border-[#141311]'
                  : 'border-[#FAF8F4]/70 text-[#FAF8F4] hover:bg-[#FAF8F4] hover:text-[#141311] hover:border-[#FAF8F4] [text-shadow:0_1px_6px_rgba(0,0,0,0.55)] shadow-[0_1px_8px_rgba(0,0,0,0.25)]'
              }`}
            >
              Inquire Now
            </button>

            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className={`lg:hidden p-2 hover:opacity-80 transition-all cursor-pointer ${
                overLight
                  ? 'text-[#141311]'
                  : 'text-[#FAF8F4] drop-shadow-[0_1px_6px_rgba(0,0,0,0.55)]'
              }`}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[70] bg-[#0F0E0D]/97 backdrop-blur-xl text-[#FAF8F4] flex flex-col justify-between p-8"
          >
            <div className="flex items-center justify-between">
              <img
                src={signatureLogo}
                alt="The Signature Bath Studio"
                className="h-12 w-auto object-contain select-none"
              />
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="p-2 text-[#FAF8F4]/80 hover:text-white cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex flex-col gap-7 my-auto">
              {NAV_ITEMS.map((item, idx) => (
                <motion.button
                  key={item.target}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * idx, duration: 0.4 }}
                  onClick={() => handleLinkClick(item.target)}
                  className="text-left font-display text-2xl sm:text-3xl tracking-[0.18em] uppercase text-[#FAF8F4]/90 hover:text-[#B89B72] transition-colors cursor-pointer"
                >
                  {item.label}
                </motion.button>
              ))}
            </div>

            <div className="pt-6 border-t border-white/15 flex flex-col gap-4">
              <button
                onClick={() => {
                  setMobileOpen(false)
                  onInquire()
                }}
                className="w-full border border-[#FAF8F4]/60 py-3.5 text-xs tracking-[0.22em] uppercase text-[#FAF8F4] hover:bg-[#FAF8F4] hover:text-[#141311] transition-all cursor-pointer"
              >
                Inquire Now
              </button>
              <p className="text-[11px] tracking-[0.18em] uppercase text-[#FAF8F4]/50 text-center">
                The Art of Immersion
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
