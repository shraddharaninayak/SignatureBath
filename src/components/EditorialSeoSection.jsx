export default function EditorialSeoSection({ onNavigate }) {
  const linkCls =
    'underline underline-offset-4 decoration-[#1A1917]/45 hover:decoration-[#1A1917] text-[#1A1917] cursor-pointer'

  return (
    <section
      id="story"
      aria-label="Luxury Bathrooms and Sanitaryware Overview"
      className="bg-[#FBFAF8] pt-6 pb-16 sm:pt-8 sm:pb-20"
    >
      <div className="mx-auto max-w-[760px] px-5 sm:px-6 text-center">
        <h2 className="font-ui text-base sm:text-lg font-medium tracking-[0.14em] uppercase text-[#1A1917] leading-[1.45]">
          Luxury Bathrooms, Sanitaryware &amp;
          <br className="hidden sm:inline" /> Architectural Fittings
        </h2>

        <div className="mt-6 space-y-4 text-xs sm:text-[13px] leading-[1.75] text-[#4A4640]">
          <p>
            The Signature Bath Studio curates architectural collections of
            luxury bath fixtures, stone basins, and bespoke fittings for private
            residences and boutique hospitality spaces. Guided by timeless
            proportion, our showroom pairs understated European elegance with
            natural materials including honed travertine, bookmatched marble,
            and sustainably sourced walnut timber.
          </p>

          <p>
            Conceived to bring spa-grade calm into everyday rituals, our suite
            range spans sculpted{' '}
            <button
              type="button"
              onClick={() => onNavigate?.('#categories')}
              className={linkCls}
            >
              freestanding baths
            </button>{' '}
            and velvety{' '}
            <button
              type="button"
              onClick={() => onNavigate?.('#materials')}
              className={linkCls}
            >
              stone baths
            </button>{' '}
            alongside carved{' '}
            <button
              type="button"
              onClick={() => onNavigate?.('#lookbook')}
              className={linkCls}
            >
              vanity units
            </button>
            , ceiling-recessed{' '}
            <button
              type="button"
              onClick={() => onNavigate?.('#categories')}
              className={linkCls}
            >
              rainfall showers
            </button>
            , fluted alabaster lighting, and precision PVD champagne brassware.
          </p>

          <p>
            Balancing contemporary architectural lines with enduring classical
            finishes, every piece is displayed in natural daylight at The
            Signature Bath Studio showroom for residential clients, interior
            designers, and architects.
          </p>
        </div>
      </div>
    </section>
  )
}
