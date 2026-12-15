import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'

const COUNTRY_CODES = [
  { label: 'India (+91)', code: '+91' },
  { label: 'United Kingdom (+44)', code: '+44' },
  { label: 'UAE (+971)', code: '+971' },
  { label: 'United States (+1)', code: '+1' },
]

export default function ContactEnquirySection() {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [country, setCountry] = useState(COUNTRY_CODES[0].code)
  const [phone, setPhone] = useState('')
  const [question, setQuestion] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section
      id="contact"
      aria-label="Contact Us"
      className="bg-[#FBFAF8] pt-14 pb-12 sm:pt-16 sm:pb-14"
    >
      <div className="mx-auto max-w-[520px] px-5 sm:px-6 text-center">
        <h2 className="font-ui text-lg sm:text-xl font-medium tracking-[0.15em] uppercase text-[#1A1917]">
          Contact Us
        </h2>
        <p className="mt-3 text-xs sm:text-[13px] leading-[1.65] text-[#4A4640]">
          If you would like to discuss a project, you can contact our studio
          team on{' '}
          <a
            href="tel:+919820044120"
            className="text-[#1A1917] hover:underline underline-offset-2"
          >
            +91 98200 44120
          </a>{' '}
          or email us at{' '}
          <a
            href="mailto:concierge@signaturebathstudio.com"
            className="text-[#1A1917] hover:underline underline-offset-2"
          >
            concierge@signaturebathstudio.com
          </a>
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="mt-8 space-y-3.5 text-left">
            <input
              type="text"
              required
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="FIRST NAME"
              aria-label="First name"
              className="w-full h-[46px] bg-[#FFFFFF] border border-[#C9C3B8] px-4 text-xs tracking-[0.06em] text-[#1A1917] placeholder:font-ui placeholder:text-[10px] placeholder:tracking-[0.14em] placeholder:text-[#8C8981] focus:border-[#1A1917] focus:outline-none rounded-none"
            />

            <input
              type="text"
              required
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="LAST NAME"
              aria-label="Last name"
              className="w-full h-[46px] bg-[#FFFFFF] border border-[#C9C3B8] px-4 text-xs tracking-[0.06em] text-[#1A1917] placeholder:font-ui placeholder:text-[10px] placeholder:tracking-[0.14em] placeholder:text-[#8C8981] focus:border-[#1A1917] focus:outline-none rounded-none"
            />

            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="EMAIL ADDRESS"
              aria-label="Email address"
              className="w-full h-[46px] bg-[#FFFFFF] border border-[#C9C3B8] px-4 text-xs tracking-[0.06em] text-[#1A1917] placeholder:font-ui placeholder:text-[10px] placeholder:tracking-[0.14em] placeholder:text-[#8C8981] focus:border-[#1A1917] focus:outline-none rounded-none"
            />

            <div className="flex h-[46px] bg-[#FFFFFF] border border-[#C9C3B8] focus-within:border-[#1A1917]">
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                aria-label="Country dialing code"
                className="bg-transparent px-3 text-xs text-[#1A1917] border-r border-[#E4E0D9] focus:outline-none cursor-pointer"
              >
                {COUNTRY_CODES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="CONTACT NUMBER"
                aria-label="Contact number"
                className="w-full bg-transparent px-4 text-xs tracking-[0.06em] text-[#1A1917] placeholder:font-ui placeholder:text-[10px] placeholder:tracking-[0.14em] placeholder:text-[#8C8981] focus:outline-none rounded-none"
              />
            </div>

            <textarea
              rows={2}
              required
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="ENTER YOUR QUESTION"
              aria-label="Enter your question"
              className="w-full bg-[#FFFFFF] border border-[#C9C3B8] px-4 py-3 text-xs tracking-[0.06em] text-[#1A1917] placeholder:font-ui placeholder:text-[10px] placeholder:tracking-[0.14em] placeholder:text-[#8C8981] focus:border-[#1A1917] focus:outline-none resize-none rounded-none"
            />

            <button
              type="submit"
              className="w-full h-[48px] bg-[#000000] hover:bg-[#1A1917] font-ui text-[11px] font-medium tracking-[0.16em] uppercase text-[#FFFFFF] transition-colors cursor-pointer rounded-none"
            >
              Submit Enquiry
            </button>
          </form>
        ) : (
          <div className="mt-8 border border-[#E4E0D9] bg-white p-8 text-center">
            <CheckCircle2 className="w-8 h-8 text-[#1A1917] mx-auto mb-3 stroke-[1.4]" />
            <p className="font-ui text-xs font-medium tracking-[0.16em] uppercase text-[#1A1917]">
              Enquiry Received
            </p>
            <p className="mt-2 text-xs text-[#4A4640] leading-relaxed">
              Thank you, {firstName || 'Guest'}. A Signature Bath Studio
              specialist will respond shortly.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false)
                setFirstName('')
                setLastName('')
                setEmail('')
                setPhone('')
                setQuestion('')
              }}
              className="mt-5 border border-[#1A1917] px-6 py-2.5 font-ui text-[10px] tracking-[0.16em] uppercase text-[#1A1917] hover:bg-[#1A1917] hover:text-white transition-colors cursor-pointer"
            >
              Send Another Enquiry
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
