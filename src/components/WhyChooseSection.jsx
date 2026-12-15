import { Home, ShieldCheck, Star, Truck } from 'lucide-react'
import { WHY_CHOOSE_ITEMS } from '../data/studioData'

function PillarIcon({ type }) {
  const cls = 'w-5 h-5 stroke-[1.4] text-[#1A1917] mx-auto'
  switch (type) {
    case 'star':
      return <Star className={cls} />
    case 'truck':
      return <Truck className={cls} />
    case 'shield':
      return <ShieldCheck className={cls} />
    case 'home':
    default:
      return <Home className={cls} />
  }
}

export default function WhyChooseSection() {
  return (
    <section
      aria-label="Why Choose The Signature Bath Studio"
      className="bg-[#FBFAF8] py-10 sm:py-12"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-10">
        {/* Signature LUSSO Bordered Container with Top-Center Cutout Title */}
        <div className="relative border border-[#E4E0D9] px-6 sm:px-10 py-12 sm:py-14">
          <h2 className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-[#FBFAF8] px-5 font-ui text-[11px] sm:text-xs font-medium tracking-[0.16em] uppercase text-[#1A1917] whitespace-nowrap">
            Why Choose Signature
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 text-center">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div key={item.id} className="px-2">
                <PillarIcon type={item.icon} />
                <h3 className="mt-4 font-ui text-[11px] font-medium tracking-[0.14em] uppercase text-[#1A1917]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-xs leading-[1.65] text-[#4A4640] max-w-[30ch] mx-auto">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
