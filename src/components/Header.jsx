import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Heart,
  Menu,
  Phone,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react'
import { HEADER_NAV_ITEMS, SEARCHABLE_PRODUCTS } from '../data/studioData'
import signatureLogo from '../assets/signature-logo.png'

export default function Header({
  onNavigate,
  onInquire,
  onSelectProduct,
  onOpenBag,
  onOpenWishlist,
  bagCount = 0,
  wishlistCount = 0,
}) {
  const [scrolled, setScrolled] = useState(false)
  const [hoveredNav, setHoveredNav] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchFocused, setSearchFocused] = useState(false)
  const searchWrapRef = useRef(null)
  const closeMenuTimer = useRef(null)

  const isSolid = scrolled || Boolean(hoveredNav) || searchFocused

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onDocClick = (e) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target)) {
        setSearchFocused(false)
      }
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [])

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return SEARCHABLE_PRODUCTS.slice(0, 4)
    return SEARCHABLE_PRODUCTS.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.material && item.material.toLowerCase().includes(q))
    ).slice(0, 5)
  }, [searchQuery])

  const activeMegaItem = HEADER_NAV_ITEMS.find(
    (item) => item.id === hoveredNav && item.links
  )

  const handleNavEnter = (id) => {
    if (closeMenuTimer.current) clearTimeout(closeMenuTimer.current)
    setHoveredNav(id)
  }

  const handleHeaderLeave = () => {
    closeMenuTimer.current = setTimeout(() => {
      setHoveredNav(null)
    }, 120)
  }

  const handleLinkClick = (target) => {
    setHoveredNav(null)
    setMobileOpen(false)
    onNavigate(target)
  }

  const handleSelectSearchResult = (product) => {
    setSearchFocused(false)
    setMobileSearchOpen(false)
    setSearchQuery('')
    onSelectProduct?.(product)
  }

  return (
    <>
      <header
        onMouseLeave={handleHeaderLeave}
        className="fixed top-0 left-0 right-0 z-50"
      >
        {/* Top Black Announcement Bar (Exact LUSSO proportions) */}
        <div className="bg-[#000000] text-[#FFFFFF] h-[34px] sm:h-[38px] flex items-center justify-center px-3">
          <p className="font-ui text-[9px] sm:text-[11px] font-medium tracking-[0.09em] sm:tracking-[0.15em] uppercase text-center whitespace-nowrap">
            FOR EXCLUSIVE STUDIO TERMS CALL:{' '}
            <a
              href="tel:+919820044120"
              className="underline-offset-4 hover:underline"
            >
              +91 98200 44120
            </a>
          </p>
        </div>

        {/* Main Navigation Surface (Transparent Overlay at y=0 Desktop; Solid #FBFAF8 on Scroll/Hover/Mobile) */}
        <div
          className={`relative transition-colors duration-300 ${
            isSolid
              ? 'bg-[#FBFAF8] text-[#1A1917] border-b border-[#E4E0D9]'
              : 'bg-[#FBFAF8] text-[#1A1917] border-b border-[#E4E0D9] lg:bg-transparent lg:text-[#FFFFFF] lg:border-transparent'
          }`}
        >
          {/* Subtle top vignette behind transparent overlay at y=0 on desktop */}
          {!isSolid && (
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/55 via-black/25 to-transparent"
            />
          )}

          {/* Utility Row */}
          <div className="relative z-10 mx-auto flex max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-10 pt-3.5 pb-3 lg:pt-4 lg:pb-2.5">
            {/* Mobile Left Controls */}
            <div className="flex items-center gap-4 lg:hidden">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="p-1 text-current cursor-pointer"
              >
                <Menu className="w-5 h-5 stroke-[1.5]" />
              </button>
              <button
                type="button"
                onClick={() => setMobileSearchOpen((v) => !v)}
                aria-label="Toggle search"
                className="p-1 text-current cursor-pointer"
              >
                <Search className="w-[18px] h-[18px] stroke-[1.5]" />
              </button>
            </div>

            {/* Desktop Left Underline Search Bar */}
            <div
              ref={searchWrapRef}
              className="relative hidden lg:block w-[240px] xl:w-[260px]"
            >
              <div
                className={`flex items-center justify-between border-b pb-1.5 transition-colors ${
                  isSolid ? 'border-[#C9C3B8]' : 'border-white/50'
                }`}
              >
                <input
                  type="text"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value)
                    setSearchFocused(true)
                  }}
                  placeholder='Search "stone bath"'
                  aria-label="Search products"
                  className={`w-full bg-transparent text-xs outline-none ${
                    isSolid
                      ? 'text-[#1A1917] placeholder:text-[#6B6660]'
                      : 'text-white placeholder:text-white/85'
                  }`}
                />
                <Search className="w-4 h-4 stroke-[1.5] flex-shrink-0 ml-2 opacity-85" />
              </div>

              {/* Live Search Popover */}
              <AnimatePresence>
                {searchFocused && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-0 top-full mt-2 w-[340px] bg-[#FBFAF8] text-[#1A1917] border border-[#E4E0D9] shadow-[0_20px_48px_rgba(26,25,23,0.14)] p-4 z-50"
                  >
                    <p className="font-ui text-[10px] tracking-[0.16em] uppercase text-[#6B6660] mb-3">
                      {searchQuery.trim() ? 'Matching Pieces' : 'Popular Searches'}
                    </p>
                    {searchResults.length > 0 ? (
                      <div className="space-y-2.5">
                        {searchResults.map((item) => (
                          <button
                            key={item.title}
                            type="button"
                            onClick={() => handleSelectSearchResult(item)}
                            className="w-full flex items-center gap-3 text-left p-1.5 hover:bg-[#F2F0EA] transition-colors cursor-pointer"
                          >
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-11 h-11 object-cover bg-[#EAE7E1] flex-shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="font-ui text-[10px] font-medium tracking-[0.08em] uppercase text-[#1A1917] truncate">
                                {item.title}
                              </p>
                              <p className="text-[11px] text-[#6B6660] truncate">
                                {item.category}
                                {item.priceFormatted ? ` · ${item.priceFormatted}` : ''}
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-[#6B6660] py-2">
                        No pieces found for &ldquo;{searchQuery}&rdquo;.
                      </p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Center Brand Wordmark (Matches LUSSO centered wordmark proportions) */}
            <button
              type="button"
              onClick={() => handleLinkClick('#hero')}
              aria-label="The Signature Bath Studio home"
              className="lg:absolute lg:left-1/2 lg:-translate-x-1/2 flex flex-col items-center cursor-pointer focus:outline-none"
            >
              <span className="font-ui text-[17px] sm:text-[20px] lg:text-[22px] font-medium tracking-[0.28em] uppercase leading-none">
                SIGNATURE
              </span>
              <span className="font-ui text-[7.5px] sm:text-[8px] tracking-[0.34em] uppercase opacity-75 mt-1">
                THE BATH STUDIO
              </span>
            </button>

            {/* Right Minimalist Line Icons (Phone, Wishlist, Account/Consultation, Bag) */}
            <div className="flex items-center gap-4 sm:gap-5">
              <button
                type="button"
                onClick={onInquire}
                aria-label="Get in touch"
                className="p-1 text-current hover:opacity-70 transition-opacity cursor-pointer"
              >
                <Phone className="w-[18px] h-[18px] stroke-[1.4]" />
              </button>

              <button
                type="button"
                onClick={onOpenWishlist}
                aria-label="Saved pieces"
                className="hidden lg:inline-flex relative p-1 text-current hover:opacity-70 transition-opacity cursor-pointer"
              >
                <Heart className="w-[18px] h-[18px] stroke-[1.4]" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1.5 flex h-4 min-w-[16px] items-center justify-center bg-[#1A1917] text-[#FBFAF8] px-1 text-[9px] font-medium">
                    {wishlistCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={onInquire}
                aria-label="Studio appointment account"
                className="hidden lg:inline-flex p-1 text-current hover:opacity-70 transition-opacity cursor-pointer"
              >
                <User className="w-[18px] h-[18px] stroke-[1.4]" />
              </button>

              <button
                type="button"
                onClick={onOpenBag}
                aria-label="Selection bag"
                className="relative p-1 text-current hover:opacity-70 transition-opacity cursor-pointer"
              >
                <ShoppingBag className="w-[18px] h-[18px] stroke-[1.4]" />
                {bagCount > 0 && (
                  <span className="absolute -top-1 -right-1.5 flex h-4 min-w-[16px] items-center justify-center bg-[#1A1917] text-[#FBFAF8] px-1 text-[9px] font-medium">
                    {bagCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Expandable Search Bar */}
          <AnimatePresence>
            {mobileSearchOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="lg:hidden overflow-hidden border-t border-[#E4E0D9] bg-[#FBFAF8] px-4 py-3"
              >
                <div className="flex items-center border-b border-[#C9C3B8] pb-1.5">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder='Search "stone bath", "travertine", "brass"...'
                    className="w-full bg-transparent text-xs text-[#1A1917] outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setMobileSearchOpen(false)}
                    aria-label="Close search"
                    className="p-1 text-[#6B6660]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                {searchQuery.trim() && (
                  <div className="mt-3 space-y-2">
                    {searchResults.map((item) => (
                      <button
                        key={item.title}
                        type="button"
                        onClick={() => handleSelectSearchResult(item)}
                        className="w-full flex items-center gap-3 text-left py-1.5"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-10 h-10 object-cover bg-[#EAE7E1]"
                        />
                        <div className="min-w-0">
                          <p className="font-ui text-[10px] font-medium uppercase truncate text-[#1A1917]">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-[#6B6660]">
                            {item.category}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Desktop 10-Link Centered Primary Nav Row */}
          <nav
            aria-label="Primary categories"
            className="relative z-10 hidden lg:flex items-center justify-center gap-5 xl:gap-7 px-6 h-[46px]"
          >
            {HEADER_NAV_ITEMS.map((item) => {
              const isActive = hoveredNav === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => handleNavEnter(item.id)}
                  onClick={() => handleLinkClick(item.target)}
                  className="relative h-full inline-flex items-center font-ui text-[11px] font-medium tracking-[0.14em] uppercase whitespace-nowrap cursor-pointer transition-opacity hover:opacity-80"
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-[1.5px] transition-transform duration-200 origin-left ${
                      isSolid ? 'bg-[#1A1917]' : 'bg-white'
                    } ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
                  />
                </button>
              )
            })}
          </nav>

          {/* Desktop Mega-Menu Dropdown Panel */}
          <AnimatePresence>
            {activeMegaItem && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                onMouseEnter={() => handleNavEnter(activeMegaItem.id)}
                className="hidden lg:block absolute left-0 right-0 top-full bg-[#FBFAF8] text-[#1A1917] border-b border-[#E4E0D9] shadow-[0_24px_48px_rgba(26,25,23,0.12)]"
              >
                <div className="mx-auto max-w-[1280px] px-10 py-8 grid grid-cols-12 gap-8 items-center">
                  <div className="col-span-4 space-y-3">
                    <p className="font-ui text-[10px] tracking-[0.16em] uppercase text-[#6B6660]">
                      Explore {activeMegaItem.label}
                    </p>
                    <ul className="space-y-2.5">
                      {activeMegaItem.links.map((label) => (
                        <li key={label}>
                          <button
                            type="button"
                            onClick={() => handleLinkClick(activeMegaItem.target)}
                            className="text-sm text-[#1A1917] hover:underline underline-offset-4 cursor-pointer"
                          >
                            {label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="col-span-4">
                    <h4 className="font-ui text-xs font-medium tracking-[0.14em] uppercase text-[#1A1917]">
                      {activeMegaItem.featuredTitle}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#6B6660] max-w-xs">
                      {activeMegaItem.featuredDesc}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleLinkClick(activeMegaItem.target)}
                      className="mt-5 inline-flex items-center justify-center bg-[#1A1917] px-5 py-2.5 font-ui text-[10px] font-medium tracking-[0.16em] uppercase text-white hover:bg-black transition-colors cursor-pointer"
                    >
                      Explore Collection
                    </button>
                  </div>

                  <div className="col-span-4">
                    <div className="aspect-[16/10] overflow-hidden bg-[#EAE7E1]">
                      <img
                        src={activeMegaItem.featuredImage}
                        alt={activeMegaItem.featuredTitle}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Mobile Fullscreen Slide-Out Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[75] bg-black/60 backdrop-blur-[2px] flex"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-[86%] max-w-[360px] h-full bg-[#FBFAF8] text-[#1A1917] flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between px-6 py-5 border-b border-[#E4E0D9] bg-[#000000] text-white">
                  <img
                    src={signatureLogo}
                    alt="The Signature Bath Studio"
                    className="h-9 w-auto object-contain select-none"
                  />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="p-1 text-white/80 hover:text-white cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="divide-y divide-[#EFEDE8] px-6 py-2">
                  {HEADER_NAV_ITEMS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleLinkClick(item.target)}
                      className="w-full py-3.5 text-left font-ui text-xs font-medium tracking-[0.14em] uppercase text-[#1A1917] flex items-center justify-between cursor-pointer"
                    >
                      <span>{item.label}</span>
                      <span className="text-[#8C8981] text-xs">→</span>
                    </button>
                  ))}
                </nav>
              </div>

              <div className="p-6 border-t border-[#E4E0D9] space-y-3 bg-[#F2F0EA]">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenWishlist?.()
                  }}
                  className="w-full border border-[#1A1917] py-3 font-ui text-[10px] font-medium tracking-[0.16em] uppercase text-[#1A1917] cursor-pointer"
                >
                  Saved Pieces ({wishlistCount})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onInquire?.()
                  }}
                  className="w-full bg-[#1A1917] py-3 font-ui text-[10px] font-medium tracking-[0.16em] uppercase text-[#FBFAF8] cursor-pointer"
                >
                  Book Private Viewing
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
