import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, X } from 'lucide-react'

const INTEREST_OPTIONS = [
  'Freestanding Bathtubs',
  'Whirlpool & Hydrotherapy Spas',
  'Artisan Basins & Sanitaryware',
  'Architectural Tapware & Showers',
  'Full Showroom Consultation',
]

export default function InquiryModal({ open, initialInterest, onClose }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [customInterest, setCustomInterest] = useState(null)
  const [notes, setNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const activeInterest = customInterest ?? (initialInterest || INTEREST_OPTIONS[0])

  const handleClose = () => {
    setSubmitted(false)
    setCustomInterest(null)
    onClose()
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 z-[85] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg bg-[#FBFAF8] text-[#1A1917] p-7 sm:p-10 shadow-2xl"
          >
            <button
              onClick={handleClose}
              aria-label="Close inquiry modal"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#D7D2C9] text-[#1A1917] hover:bg-[#1A1917] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {!submitted ? (
              <>
                <span className="block font-ui text-[10px] tracking-[0.2em] uppercase text-[#6B6660] mb-2">
                  The Signature Bath Studio
                </span>
                <h3 className="font-ui text-xl sm:text-2xl font-medium tracking-[0.12em] uppercase">
                  Private Consultation
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#5B554D] font-light">
                  Schedule an architectural walkthrough at our showroom or request bespoke finish specifications.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-[10px] tracking-[0.18em] uppercase text-[#6E685F] mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Mehta"
                      className="w-full border border-[#D5CDC0] bg-white/80 px-4 py-2.5 text-sm text-[#141311] focus:border-[#141311] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] tracking-[0.18em] uppercase text-[#6E685F] mb-1.5">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="architect@studio.com"
                        className="w-full border border-[#D5CDC0] bg-white/80 px-4 py-2.5 text-sm text-[#141311] focus:border-[#141311] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-[0.18em] uppercase text-[#6E685F] mb-1.5">
                        Phone
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98000 00000"
                        className="w-full border border-[#D5CDC0] bg-white/80 px-4 py-2.5 text-sm text-[#141311] focus:border-[#141311] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-[0.18em] uppercase text-[#6E685F] mb-1.5">
                      Collection Focus
                    </label>
                    <select
                      value={activeInterest}
                      onChange={(e) => setCustomInterest(e.target.value)}
                      className="w-full border border-[#D5CDC0] bg-white/80 px-4 py-2.5 text-sm text-[#141311] focus:border-[#141311] focus:outline-none"
                    >
                      {!INTEREST_OPTIONS.includes(activeInterest) && (
                        <option value={activeInterest}>{activeInterest}</option>
                      )}
                      {INTEREST_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-[0.18em] uppercase text-[#6E685F] mb-1.5">
                      Project Notes (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Preferred showroom visit date or suite specifications..."
                      className="w-full border border-[#D5CDC0] bg-white/80 px-4 py-2.5 text-sm text-[#141311] focus:border-[#141311] focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#141311] py-3.5 text-[10px] tracking-[0.24em] uppercase text-[#FAF8F4] hover:bg-[#2C2925] transition-colors cursor-pointer"
                  >
                    Request Studio Appointment
                  </button>
                </form>
              </>
            ) : (
              <div className="py-10 text-center">
                <CheckCircle2 className="w-11 h-11 text-[#B89B72] mx-auto mb-4 stroke-[1.4]" />
                <h4 className="font-ui text-xl font-medium tracking-[0.12em] uppercase text-[#1A1917]">
                  Request Received
                </h4>
                <p className="mt-3 text-sm text-[#5B554D] font-light max-w-sm mx-auto leading-relaxed">
                  Thank you, {name || 'Guest'}. Our Signature Bath Studio architectural consultant will connect with you shortly regarding <span className="font-medium text-[#141311]">{activeInterest}</span>.
                </p>
                <button
                  onClick={handleClose}
                  className="mt-7 border border-[#141311] px-8 py-3 text-[10px] tracking-[0.22em] uppercase text-[#141311] hover:bg-[#141311] hover:text-white transition-colors cursor-pointer"
                >
                  Return to Studio
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
