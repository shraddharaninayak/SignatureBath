import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import signatureLogo from '../assets/signature-logo.png'

const LEFT_NAV_ITEMS = [
  { label: 'COLLECTIONS', target: '#collections' },
  { label: 'DESIGN', target: '#design' },
  { label: 'OUR STORY', target: '#story' },
]

const RIGHT_NAV_ITEM = { label: 'CONTACT', target: '#contact' }

const ALL_NAV_ITEMS = [...LEFT_NAV_ITEMS, RIGHT_NAV_ITEM]

export default function Header({ onNavigate, onInquire }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = (target) => {
    setMobileOpen(false)
    onNavigate(target)
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? 'bg-[#11100E]/88 backdrop-blur-md py-3.5 border-b border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.16)]'
            : 'bg-transparent py-5 md:py-6'
        }`}
      >
        <div className="relative mx-auto flex max-w-[1440px] items-center justify-between px-6 md:px-10 lg:px-14">
          {/* Left Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 xl:gap-9"
          >
            {LEFT_NAV_ITEMS.map((item) => (
              <button
                key={item.target}
                onClick={() => handleLinkClick(item.target)}
                className="relative py-1 text-[11px] font-normal tracking-[0.2em] uppercase text-[#FAF8F4]/92 transition-colors duration-300 hover:text-white cursor-pointer group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-[#FAF8F4] transition-all duration-300 ease-out group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* Centered Brand Logo (Desktop) / Left-aligned (Mobile & Tablet) */}
          <button
            onClick={() => handleLinkClick('#hero')}
            aria-label="The Signature Bath Studio home"
            className="lg:absolute lg:left-1/2 lg:-translate-x-1/2 flex-shrink-0 text-left focus:outline-none cursor-pointer transition-opacity duration-300 hover:opacity-90"
          >
            <img
              src={signatureLogo}
              alt="The Signature Bath Studio"
              className="h-11 sm:h-12 lg:h-13 w-auto object-contain select-none drop-shadow-[0_1px_10px_rgba(0,0,0,0.35)]"
            />
          </button>

          {/* Right Navigation, Consultation CTA & Mobile Menu Trigger */}
          <div className="flex items-center gap-6 xl:gap-8">
            <button
              onClick={() => handleLinkClick(RIGHT_NAV_ITEM.target)}
              className="hidden lg:inline-block relative py-1 text-[11px] font-normal tracking-[0.2em] uppercase text-[#FAF8F4]/92 transition-colors duration-300 hover:text-white cursor-pointer group"
            >
              {RIGHT_NAV_ITEM.label}
              <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-[#FAF8F4] transition-all duration-300 ease-out group-hover:w-full" />
            </button>

            <button
              onClick={onInquire}
              className={`hidden sm:inline-flex items-center justify-center border px-4 py-2 text-[10px] font-medium tracking-[0.22em] uppercase text-[#FAF8F4] transition-all duration-300 hover:bg-[#FAF8F4] hover:text-[#141311] hover:border-[#FAF8F4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF8F4]/80 cursor-pointer ${
                scrolled
                  ? 'border-[#FAF8F4]/55'
                  : 'border-[#FAF8F4]/70 bg-[#0D0C0A]/20 backdrop-blur-[2px]'
              }`}
            >
              Inquire
            </button>

            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 -mr-2 text-[#FAF8F4] hover:opacity-80 transition-opacity cursor-pointer"
            >
              <Menu className="w-5 h-5 stroke-[1.5]" />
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
                className="h-11 w-auto object-contain select-none"
              />
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 text-[#FAF8F4]/80 hover:text-white cursor-pointer"
              >
                <X className="w-6 h-6 stroke-[1.5]" />
              </button>
            </div>

            <div className="flex flex-col gap-7 my-auto">
              {ALL_NAV_ITEMS.map((item, idx) => (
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
