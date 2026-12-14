import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Preloader from './components/Preloader'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import CollectionShowcase from './components/CollectionShowcase'
import WaterImmersionSection from './components/WaterImmersionSection'
import MaterialsSection from './components/MaterialsSection'
import ProductCardsSection from './components/ProductCardsSection'
import ExperienceSection from './components/ExperienceSection'
import PremiumCtaSection from './components/PremiumCtaSection'
import Footer from './components/Footer'
import ProductModal from './components/ProductModal'
import InquiryModal from './components/InquiryModal'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [loading, setLoading] = useState(true)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [inquiryOpen, setInquiryOpen] = useState(false)
  const [inquiryInterest, setInquiryInterest] = useState('')
  const lenisRef = useRef(null)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1150)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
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
      lenisRef.current.scrollTo(el, { offset: 0, duration: 1.25 })
    } else {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const openInquiry = (interest = '') => {
    setInquiryInterest(interest)
    setInquiryOpen(true)
  }

  return (
    <div className="min-h-screen bg-[#F6F3ED] text-[#141311]">
      <Preloader visible={loading} />

      <Header
        onNavigate={scrollToTarget}
        onInquire={() => openInquiry('Full Showroom Consultation')}
      />

      <main>
        {/* 01: Full-Viewport Architectural Hero */}
        <HeroSection
          ready={!loading}
          onExplore={() => scrollToTarget('#collections')}
        />

        {/* 02: Elevated 3-Card Collection Showcase */}
        <CollectionShowcase
          onSelectProduct={(item) => setSelectedProduct(item)}
          onExploreMore={() => scrollToTarget('#design')}
        />

        {/* 03: Interactive Water Immersion Interlude */}
        <WaterImmersionSection />

        {/* 05: Materials and Craftsmanship Asymmetric Editorial Grid */}
        <MaterialsSection
          onLearnMore={() => openInquiry('Architectural Tapware & Showers')}
        />

        {/* 06: Product Collection Cards 4-Column Spotlight Slider */}
        <ProductCardsSection
          onSelectProduct={(card) => setSelectedProduct(card)}
        />

        {/* 07: The Signature Experience / Beauty in Every Curve */}
        <ExperienceSection
          onExploreExperience={(chapter) =>
            openInquiry(`${chapter.titleLine1} ${chapter.titleLine2}`)
          }
        />

        {/* 08: 09 / Private Consultation Ripple CTA */}
        <PremiumCtaSection
          onOpenInquiry={() => openInquiry('Full Showroom Consultation')}
        />
      </main>

      {/* 09: Obsidian Architectural Footer */}
      <Footer
        onNavigate={scrollToTarget}
        onOpenInquiry={() => openInquiry('Full Showroom Consultation')}
      />

      {/* Interactive Frontend Specification & Consultation Modals */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onInquire={(title) => openInquiry(title)}
      />

      <InquiryModal
        open={inquiryOpen}
        initialInterest={inquiryInterest}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  )
}
