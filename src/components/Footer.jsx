import { useState } from 'react'
import { ChevronDown, Plus, Minus } from 'lucide-react'
import signatureLogo from '../assets/signature-logo.png'

const USEFUL_LINKS = [
  { label: 'About The Studio', target: '#story' },
  { label: 'Freestanding Baths', target: '#categories' },
  { label: 'Designer Washbasins', target: '#categories' },
  { label: 'Vanity Units', target: '#materials' },
  { label: 'Rainfall Showers', target: '#categories' },
  { label: 'PVD Brassware', target: '#materials' },
  { label: 'As Seen In The Studio', target: '#lookbook' },
  { label: 'The Design Edit', target: '#design-edit' },
  { label: 'Trade & Architects', action: 'inquire' },
  { label: 'Book Private Viewing', action: 'inquire' },
  { label: 'Contact Us', target: '#contact' },
]

const LEGAL_LINKS = [
  'Sitemap',
  'Privacy Policy',
  'Cookie Policy',
  'Terms & Conditions',
  'Stone Care Guide',
]

function SocialIcon({ name }) {
  switch (name) {
    case 'Facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
          <path d="M13.5 9H16V6h-2.5C11.57 6 10 7.57 10 9.5V11H8v3h2v6h3v-6h2.25l.75-3H13V9.5c0-.28.22-.5.5-.5Z" />
        </svg>
      )
    case 'Instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          className="w-3.5 h-3.5"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'LinkedIn':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
          <path d="M6.94 8.5H4.1V19h2.84V8.5ZM5.52 4A1.65 1.65 0 1 0 5.5 7.3a1.65 1.65 0 0 0 .02-3.3ZM20 12.82c0-2.79-1.49-4.57-3.79-4.57-1.62 0-2.48.88-2.92 1.56V8.5H10.5c.04.88 0 10.5 0 10.5h2.79v-5.86c0-.32.02-.64.12-.87.25-.64.83-1.31 1.81-1.31 1.28 0 1.98.97 1.98 2.4V19H20v-6.18Z" />
        </svg>
      )
    case 'YouTube':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
          <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.44A2.75 2.75 0 0 0 2.42 7.2 28.6 28.6 0 0 0 2 12a28.6 28.6 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95C6.07 19.2 12 19.2 12 19.2s5.93 0 7.64-.44a2.75 2.75 0 0 0 1.94-1.95A28.6 28.6 0 0 0 22 12a28.6 28.6 0 0 0-.42-4.81ZM10 15V9l5.2 3L10 15Z" />
        </svg>
      )
  }
}

export default function Footer({ onNavigate, onOpenInquiry }) {
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [openAccordion, setOpenAccordion] = useState(null)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!newsletterEmail.trim()) return
    setSubscribed(true)
    setNewsletterEmail('')
  }

  const handleUsefulClick = (item) => {
    if (item.action === 'inquire') {
      onOpenInquiry?.()
    } else if (item.target) {
      onNavigate?.(item.target)
    }
  }

  const toggleAccordion = (key) => {
    setOpenAccordion((prev) => (prev === key ? null : key))
  }

  const newsletterBlock = (
    <div>
      <h3 className="font-ui text-xs sm:text-[13px] font-medium tracking-[0.14em] uppercase text-[#FFFFFF]">
        Exclusive Inspiration, Curated For You
      </h3>
      <p className="mt-2.5 text-xs text-[#A7A199] leading-relaxed max-w-sm">
        Sign up for design inspiration, showroom previews, and new stone &amp;
        brassware releases.
      </p>

      {!subscribed ? (
        <form
          onSubmit={handleSubscribe}
          className="mt-6 flex items-center justify-between border-b border-[#FFFFFF]/45 pb-2.5"
        >
          <input
            type="email"
            required
            value={newsletterEmail}
            onChange={(e) => setNewsletterEmail(e.target.value)}
            placeholder="EMAIL"
            aria-label="Newsletter email address"
            className="w-full bg-transparent text-xs text-white placeholder:font-ui placeholder:text-[10px] placeholder:tracking-[0.16em] placeholder:text-[#A7A199] focus:outline-none"
          />
          <button
            type="submit"
            className="ml-4 font-ui text-[10px] font-medium tracking-[0.16em] uppercase text-[#FFFFFF] hover:opacity-70 transition-opacity flex-shrink-0 cursor-pointer"
          >
            Subscribe
          </button>
        </form>
      ) : (
        <p className="mt-6 text-xs text-[#D8D3CA] border-b border-[#2A2927] pb-2.5">
          Thank you for subscribing to The Signature Bath Studio updates.
        </p>
      )}

      <p className="mt-3 text-[11px] text-[#A7A199]">
        By signing up you agree to our{' '}
        <button
          type="button"
          onClick={onOpenInquiry}
          className="underline underline-offset-2 hover:text-white cursor-pointer"
        >
          privacy policy
        </button>
        .
      </p>
    </div>
  )

  return (
    <footer className="bg-[#000000] text-[#D8D3CA]">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-10 pt-14 pb-10 lg:pt-16">
        {/* Mobile Layout: Newsletter First + Collapsible Accordions (Exact LUSSO Mobile Footer) */}
        <div className="lg:hidden space-y-8">
          {newsletterBlock}

          <div className="divide-y divide-[#2A2927] border-t border-b border-[#2A2927]">
            {/* GET IN TOUCH */}
            <div>
              <button
                type="button"
                onClick={() => toggleAccordion('touch')}
                className="w-full py-4 flex items-center justify-between font-ui text-[11px] font-medium tracking-[0.16em] uppercase text-white cursor-pointer"
              >
                <span>Get In Touch</span>
                {openAccordion === 'touch' ? (
                  <Minus className="w-4 h-4 stroke-[1.5]" />
                ) : (
                  <Plus className="w-4 h-4 stroke-[1.5]" />
                )}
              </button>
              {openAccordion === 'touch' && (
                <div className="pb-5 space-y-3 text-xs text-[#D8D3CA]">
                  <p>+91 98200 44120</p>
                  <p>concierge@signaturebathstudio.com</p>
                  <p>appointments@signaturebathstudio.com</p>
                  <div className="flex items-center gap-2.5 pt-2">
                    {['Facebook', 'Instagram', 'LinkedIn', 'YouTube'].map(
                      (s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={onOpenInquiry}
                          aria-label={s}
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
                        >
                          <SocialIcon name={s} />
                        </button>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* USEFUL LINKS */}
            <div>
              <button
                type="button"
                onClick={() => toggleAccordion('links')}
                className="w-full py-4 flex items-center justify-between font-ui text-[11px] font-medium tracking-[0.16em] uppercase text-white cursor-pointer"
              >
                <span>Useful Links</span>
                {openAccordion === 'links' ? (
                  <Minus className="w-4 h-4 stroke-[1.5]" />
                ) : (
                  <Plus className="w-4 h-4 stroke-[1.5]" />
                )}
              </button>
              {openAccordion === 'links' && (
                <ul className="pb-5 space-y-2.5 text-xs">
                  {USEFUL_LINKS.map((item) => (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={() => handleUsefulClick(item)}
                        className="text-[#D8D3CA] hover:text-white cursor-pointer"
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* LEGAL */}
            <div>
              <button
                type="button"
                onClick={() => toggleAccordion('legal')}
                className="w-full py-4 flex items-center justify-between font-ui text-[11px] font-medium tracking-[0.16em] uppercase text-white cursor-pointer"
              >
                <span>Legal</span>
                {openAccordion === 'legal' ? (
                  <Minus className="w-4 h-4 stroke-[1.5]" />
                ) : (
                  <Plus className="w-4 h-4 stroke-[1.5]" />
                )}
              </button>
              {openAccordion === 'legal' && (
                <ul className="pb-5 space-y-2.5 text-xs">
                  {LEGAL_LINKS.map((label) => (
                    <li key={label}>
                      <button
                        type="button"
                        onClick={onOpenInquiry}
                        className="text-[#D8D3CA] hover:text-white cursor-pointer"
                      >
                        {label}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        {/* Desktop 3-Column Upper Layout (Exact LUSSO Footer Columns) */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-12">
          {/* Left Column: Contact, Socials & Copyright */}
          <div className="lg:col-span-4 space-y-6 text-xs leading-relaxed">
            <p className="max-w-xs text-[#D8D3CA]">
              Experience the architectural calm of The Signature Bath Studio and
              let us help you craft a space of enduring elegance.
            </p>

            <p className="text-[#FFFFFF]">
              <a href="tel:+919820044120" className="hover:underline">
                +91 98200 44120
              </a>
            </p>

            <div className="space-y-1 text-[#D8D3CA]">
              <p>concierge@signaturebathstudio.com</p>
              <p>appointments@signaturebathstudio.com</p>
              <p>projects@signaturebathstudio.com</p>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              {['Facebook', 'Instagram', 'LinkedIn', 'YouTube'].map((label) => (
                <button
                  key={label}
                  type="button"
                  onClick={onOpenInquiry}
                  aria-label={label}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
                >
                  <SocialIcon name={label} />
                </button>
              ))}
            </div>

            <p className="text-[11px] text-[#A7A199] max-w-xs leading-relaxed pt-2">
              © 2026 The Signature Bath Studio. All curations and architectural
              specifications are presented exclusively by The Signature Bath
              Studio. All rights reserved.
            </p>
          </div>

          {/* Middle Column: Vertical Useful Links Stack */}
          <div className="lg:col-span-4">
            <ul className="space-y-2.5 text-xs">
              {USEFUL_LINKS.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => handleUsefulClick(item)}
                    className="text-[#D8D3CA] hover:text-white transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Newsletter Signup */}
          <div className="lg:col-span-4">{newsletterBlock}</div>
        </div>

        {/* Lower Centered Brand Emblem */}
        <div className="mt-14 mb-10 flex flex-col items-center justify-center text-center">
          <img
            src={signatureLogo}
            alt="The Signature Bath Studio"
            className="h-12 sm:h-14 w-auto object-contain select-none opacity-95"
          />
          <p className="lg:hidden mt-4 text-[11px] text-[#A7A199] max-w-xs leading-relaxed">
            © 2026 The Signature Bath Studio. All rights reserved.
          </p>
        </div>

        {/* Bottom Region & Legal Row */}
        <div className="pt-6 border-t border-[#2A2927] flex flex-col lg:flex-row items-center lg:items-end justify-between gap-6 text-[11px] text-[#A7A199]">
          <div className="text-center lg:text-left space-y-2">
            <button
              type="button"
              onClick={onOpenInquiry}
              className="inline-flex items-center gap-1.5 text-xs text-white underline underline-offset-4 cursor-pointer"
            >
              <span>India (₹)</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            <p className="leading-relaxed">
              The Signature Bath Studio Flagship Gallery • Architectural Design
              District
              <br />
              Private Showroom Appointments Daily: 10:30 AM – 7:30 PM
            </p>
          </div>

          <div className="hidden lg:flex flex-wrap items-center gap-6">
            {LEGAL_LINKS.map((label) => (
              <button
                key={label}
                type="button"
                onClick={onOpenInquiry}
                className="text-[#D8D3CA] hover:text-white transition-colors cursor-pointer"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
