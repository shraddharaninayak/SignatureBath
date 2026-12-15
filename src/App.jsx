import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Preloader from './components/Preloader'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import CategoryCarousel from './components/CategoryCarousel'
import MaterialShowcaseGrid from './components/MaterialShowcaseGrid'
import WhyChooseSection from './components/WhyChooseSection'
import StudioLookbookSection from './components/StudioLookbookSection'
import DesignEditSplitSection from './components/DesignEditSplitSection'
import ContactEnquirySection from './components/ContactEnquirySection'
import EditorialSeoSection from './components/EditorialSeoSection'
import Footer from './components/Footer'
import HotspotDrawer from './components/HotspotDrawer'
import SelectionBagDrawer from './components/SelectionBagDrawer'
import ProductModal from './components/ProductModal'
import InquiryModal from './components/InquiryModal'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [loading, setLoading] = useState(true)
  const [selectedHotspot, setSelectedHotspot] = useState(null)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [drawerMode, setDrawerMode] = useState('bag')
  const [bagItems, setBagItems] = useState([])
  const [wishlistItems, setWishlistItems] = useState([])
  const [inquiryOpen, setInquiryOpen] = useState(false)
  const [inquiryInterest, setInquiryInterest] = useState('')
  const lenisRef = useRef(null)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 750)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const scrollToTarget = (selector) => {
    const el = document.querySelector(selector)
    if (!el) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -96, duration: 1.15 })
    } else {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const openInquiry = (interest = '') => {
    setInquiryInterest(interest)
    setInquiryOpen(true)
  }

  const handleAddToBag = (product, selectedFinish = 'Signature Finish', qty = 1) => {
    setBagItems((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.id === product.id && item.selectedFinish === selectedFinish
      )
      if (idx >= 0) {
        const next = [...prev]
        next[idx] = { ...next[idx], qty: next[idx].qty + qty }
        return next
      }
      return [...prev, { ...product, selectedFinish, qty }]
    })
    setDrawerMode('bag')
    setDrawerOpen(true)
  }

  const handleUpdateBagQty = (id, selectedFinish, nextQty) => {
    if (nextQty <= 0) {
      handleRemoveBagItem(id, selectedFinish)
      return
    }
    setBagItems((prev) =>
      prev.map((item) =>
        item.id === id && item.selectedFinish === selectedFinish
          ? { ...item, qty: nextQty }
          : item
      )
    )
  }

  const handleRemoveBagItem = (id, selectedFinish) => {
    setBagItems((prev) =>
      prev.filter(
        (item) => !(item.id === id && item.selectedFinish === selectedFinish)
      )
    )
  }

  const handleToggleWishlist = (product) => {
    setWishlistItems((prev) => {
      const exists = prev.some((item) => item.id === product.id)
      return exists
        ? prev.filter((item) => item.id !== product.id)
        : [...prev, product]
    })
  }

  const bagCount = bagItems.reduce((sum, item) => sum + item.qty, 0)

  return (
    <div className="min-h-screen bg-[#FBFAF8] text-[#1A1917]">
      <Preloader visible={loading} />

      <Header
        onNavigate={scrollToTarget}
        onInquire={() => openInquiry('Full Showroom Consultation')}
        onSelectProduct={(item) => setSelectedProduct(item)}
        onOpenBag={() => {
          setDrawerMode('bag')
          setDrawerOpen(true)
        }}
        onOpenWishlist={() => {
          setDrawerMode('wishlist')
          setDrawerOpen(true)
        }}
        bagCount={bagCount}
        wishlistCount={wishlistItems.length}
      />

      <main>
        {/* 01: Full-Bleed Architectural Hero with Shoppable Hotspots */}
        <HeroSection
          ready={!loading}
          onExplore={() => scrollToTarget('#categories')}
          onSelectHotspot={(spot) => setSelectedHotspot(spot)}
        />

        {/* 02: Shop By Category 10-Tile Carousel */}
        <CategoryCarousel
          onSelectProduct={(product) => setSelectedProduct(product)}
        />

        {/* 03: Two 3-Column Material & Finish Collection Grids */}
        <MaterialShowcaseGrid
          onSelectProduct={(product) => setSelectedProduct(product)}
        />

        {/* 04: Why Choose Signature Bordered 4-Pillar Strip */}
        <WhyChooseSection />

        {/* 05: As Seen In The Studio 5-Column Shoppable Showcase */}
        <StudioLookbookSection
          onAddToBag={handleAddToBag}
          onSelectProduct={(item) => setSelectedProduct(item)}
        />

        {/* 06: The Design Edit & Trusted By Split Section */}
        <DesignEditSplitSection
          onExploreEdit={() => openInquiry('Coastal Sanctuary Suites')}
        />

        {/* 07: Centered Inline Contact Us Enquiry Form */}
        <ContactEnquirySection />

        {/* 08: Brand Authority Editorial Reading Block */}
        <EditorialSeoSection onNavigate={scrollToTarget} />
      </main>

      {/* 09: Solid Black Architectural Footer */}
      <Footer
        onNavigate={scrollToTarget}
        onOpenInquiry={() => openInquiry('Full Showroom Consultation')}
      />

      {/* Interactive Hero Hotspot Slide-Over Drawer */}
      <HotspotDrawer
        product={selectedHotspot}
        onClose={() => setSelectedHotspot(null)}
        onAddToBag={handleAddToBag}
        onViewDetails={(product) => setSelectedProduct(product)}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={
          selectedHotspot
            ? wishlistItems.some((i) => i.id === selectedHotspot.id)
            : false
        }
      />

      {/* Interactive Selection Bag & Saved Ideabook Drawer */}
      <SelectionBagDrawer
        open={drawerOpen}
        mode={drawerMode}
        bagItems={bagItems}
        wishlistItems={wishlistItems}
        onClose={() => setDrawerOpen(false)}
        onUpdateQty={handleUpdateBagQty}
        onRemoveBagItem={handleRemoveBagItem}
        onAddWishlistToBag={(item) =>
          handleAddToBag(item, item.finishes?.[0] || 'Signature Finish', 1)
        }
        onRemoveWishlistItem={(id) =>
          setWishlistItems((prev) => prev.filter((item) => item.id !== id))
        }
        onRequestConsultation={(summary) => openInquiry(summary)}
      />

      {/* Product Specification Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
        onInquire={(title) => openInquiry(title)}
      />

      {/* Studio Consultation Modal */}
      <InquiryModal
        open={inquiryOpen}
        initialInterest={inquiryInterest}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  )
}
