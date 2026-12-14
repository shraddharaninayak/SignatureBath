import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import craftWashbasinVanity from '../assets/studio/craft-washbasin-vanity.jpg'

export default function PremiumCtaSection({ onOpenInquiry }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="contact"
      aria-label="Private Consultation CTA"
      className="relative bg-[#F6F3ED] py-20 md:py-28 lg:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-12">
        <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* Left Side: High-Quality Vanity & Washbasin Architectural Photograph */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-start-1 lg:col-end-8 lg:row-start-1 overflow-hidden bg-[#EAE5DB]"
          >
            <div className="aspect-[4/3] sm:aspect-[16/11] lg:aspect-[5/4] w-full overflow-hidden">
              <img
                src={craftWashbasinVanity}
                alt="Sculpted travertine oval washbasin and fluted walnut vanity unit at The Signature Bath Studio"
                className="h-full w-full object-cover object-[35%_56%] lg:object-[25%_56%] select-none transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03]"
              />
            </div>
          </motion.div>

          {/* Right Side: Overlapping Crisp White Content Panel */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.85,
              delay: prefersReducedMotion ? 0 : 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 mx-3 -mt-8 sm:mx-6 sm:-mt-10 lg:mx-0 lg:mt-0 lg:col-start-6 lg:col-end-13 lg:row-start-1 bg-white p-8 sm:p-10 md:p-12 lg:p-14 xl:p-16 shadow-[0_24px_64px_-20px_rgba(20,18,15,0.14)]"
          >
            <h2 className="font-editorial text-[2rem] sm:text-[2.45rem] lg:text-[2.75rem] xl:text-[3rem] font-normal tracking-[0.01em] leading-[1.14] text-[#141311]">
              Let&apos;s Create Your Perfect Bathroom
            </h2>

            <p className="mt-4 sm:mt-5 text-sm sm:text-[15px] leading-[1.72] font-light text-[#6E685F] max-w-[44ch]">
              Explore our curated luxury bathroom collections of sculpted stone
              basins, architectural tapware, and rainfall suites, or connect
              with our showroom specialists for a tailored consultation.
            </p>

            <div className="mt-7 sm:mt-8">
              <button
                type="button"
                onClick={() => onOpenInquiry?.()}
                className="group inline-flex items-center gap-3.5 bg-[#141311] px-8 py-4 text-[11px] font-medium tracking-[0.2em] uppercase text-[#FAF8F4] transition-all duration-300 hover:bg-[#2C2925] hover:shadow-[0_14px_30px_rgba(20,18,15,0.2)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141311] focus-visible:ring-offset-2 cursor-pointer"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-4 h-4 stroke-[1.6] transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
