import signatureLogo from '../assets/signature-logo.png'

const FOOTER_NAV = [
  { label: 'COLLECTIONS', target: '#collections' },
  { label: 'DESIGN', target: '#design' },
  { label: 'OUR STORY', target: '#story' },
  { label: 'CONTACT', target: '#contact' },
]

const STUDIO_LINKS = [
  'Freestanding Tubs',
  'Whirlpool & Spa',
  'Sanitaryware & Basins',
  'Privacy Policy',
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
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-3.5 h-3.5">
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
  return (
    <footer className="relative bg-[#0B0B0A] text-[#FAF8F4] overflow-hidden">
      {/* Subtle dark architectural marble / water-vein atmospheric glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          background:
            'radial-gradient(ellipse at 18% 40%, rgba(184,155,114,0.16) 0%, transparent 50%), radial-gradient(ellipse at 82% 75%, rgba(255,255,255,0.08) 0%, transparent 45%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-6 md:px-12 pt-16 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12">
          {/* Left Column: Brand Logo + Tagline + Contact Us Outline Button */}
          <div className="lg:col-span-5">
            <img
              src={signatureLogo}
              alt="The Signature Bath Studio"
              className="h-16 sm:h-20 w-auto object-contain select-none"
            />
            <div className="my-5 h-[1px] w-full max-w-xs bg-white/15" />
            <p className="text-xs tracking-[0.22em] uppercase text-[#D8D1C5]">
              The Art of Immersion.
            </p>
            <div className="mt-7">
              <button
                onClick={onOpenInquiry}
                className="border border-white/55 px-7 py-3 text-[10px] tracking-[0.24em] uppercase text-[#FAF8F4] transition-all duration-300 hover:bg-[#FAF8F4] hover:text-[#0B0B0A] hover:border-[#FAF8F4] cursor-pointer"
              >
                Contact Us
              </button>
            </div>
          </div>

          {/* Right Column: Top Nav + Sub-Columns */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="flex flex-wrap items-center gap-6 sm:gap-10 pb-5 border-b border-white/15">
              {FOOTER_NAV.map((item) => (
                <button
                  key={item.target}
                  onClick={() => onNavigate(item.target)}
                  className="text-[11px] tracking-[0.22em] uppercase text-[#FAF8F4]/90 hover:text-[#B89B72] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-7">
              <div>
                <ul className="space-y-2.5">
                  {STUDIO_LINKS.map((label) => (
                    <li key={label}>
                      <button
                        onClick={() =>
                          label === 'Privacy Policy'
                            ? onOpenInquiry()
                            : onNavigate('#collections')
                        }
                        className="text-xs tracking-[0.06em] text-[#B9B2A6] hover:text-white transition-colors cursor-pointer"
                      >
                        {label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-[11px] tracking-[0.22em] uppercase text-[#FAF8F4] mb-2">
                  Contact
                </p>
                <p className="text-xs text-[#B9B2A6] leading-relaxed mb-5">
                  The Signature Bath Studio Showroom
                  <br />
                  Private Architectural Appointments Daily
                </p>

                <p className="text-[10px] tracking-[0.22em] uppercase text-[#FAF8F4]/80 mb-3">
                  Follow Us
                </p>
                <div className="flex items-center gap-3">
                  {['Facebook', 'Instagram', 'LinkedIn', 'YouTube'].map((label) => (
                    <button
                      key={label}
                      onClick={onOpenInquiry}
                      aria-label={label}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-white/80 transition-all duration-300 hover:border-white hover:bg-white hover:text-[#0B0B0A] cursor-pointer"
                    >
                      <SocialIcon name={label} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#8E877D]">
          <p>2026 The Signature Bath Studio. All Rights Reserved.</p>
          <p className="tracking-[0.06em]">Luxury Bath &amp; Sanitaryware Studio.</p>
        </div>
      </div>
    </footer>
  )
}
