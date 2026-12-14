import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import heroVideoSrc from '../assets/hero-section.mp4'

gsap.registerPlugin(ScrollTrigger)

export default function HeroSection({ ready = true, onExplore }) {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const video = videoRef.current
    if (!section || !video) return

    // Enforce paused initial state; scrolling strictly controls playback
    video.pause()

    let ctx = null
    let mm = null
    let targetTime = 0
    let isInitialized = false

    const syncVideoFrame = () => {
      if (!video || video.readyState < 1 || !Number.isFinite(video.duration)) return
      if (!video.seeking && Math.abs(video.currentTime - targetTime) > 0.01) {
        video.currentTime = targetTime
      }
    }

    const initScrollTimeline = () => {
      if (isInitialized) {
        ScrollTrigger.refresh()
        return
      }
      const duration = video.duration
      if (!Number.isFinite(duration) || duration <= 0) return
      isInitialized = true

      video.pause()
      video.currentTime = 0

      mm = gsap.matchMedia()
      ctx = gsap.context(() => {
        const setupPin = (isDesktop) => {
          const playhead = { time: 0 }

          gsap.set(video, {
            objectPosition: isDesktop ? '50% 50%' : '50% 45%',
          })

          const tl = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: isDesktop ? '+=360%' : '+=240%',
              pin: true,
              pinSpacing: true,
              scrub: 0.45,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: () => {
                targetTime = Math.min(Math.max(playhead.time, 0), duration - 0.001)
                syncVideoFrame()
              },
            },
          })

          // Map full video duration linearly across total pinned scroll [0 -> 1]
          tl.to(
            playhead,
            {
              time: duration - 0.02,
              duration: 1,
              ease: 'none',
            },
            0
          )

          // Portrait mobile: smoothly adjust horizontal video object-position to keep key tubs & splashes centered
          if (!isDesktop) {
            tl.to(
              video,
              {
                objectPosition: '35% 46%',
                duration: 0.48,
                ease: 'sine.inOut',
              },
              0.05
            ).to(
              video,
              {
                objectPosition: '68% 46%',
                duration: 0.42,
                ease: 'sine.inOut',
              },
              0.55
            )
          }
        }

        mm.add('(min-width: 768px)', () => setupPin(true))
        mm.add('(max-width: 767px)', () => setupPin(false))
      }, section)

      gsap.ticker.add(syncVideoFrame)
      ScrollTrigger.refresh()
    }

    const onLoadedMetadata = () => {
      initScrollTimeline()
    }

    const onSeeked = () => {
      if (Math.abs(video.currentTime - targetTime) > 0.015) {
        video.currentTime = targetTime
      }
    }

    video.addEventListener('loadedmetadata', onLoadedMetadata)
    video.addEventListener('loadeddata', onLoadedMetadata)
    video.addEventListener('seeked', onSeeked)

    if (video.readyState >= 1) {
      initScrollTimeline()
    }

    return () => {
      video.removeEventListener('loadedmetadata', onLoadedMetadata)
      video.removeEventListener('loadeddata', onLoadedMetadata)
      video.removeEventListener('seeked', onSeeked)
      gsap.ticker.remove(syncVideoFrame)
      if (ctx) ctx.revert()
      if (mm) mm.revert()
    }
  }, [])

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative h-screen min-h-[620px] w-full overflow-hidden bg-[#0C0B0A]"
    >
      {/* Full-screen scroll-controlled HTML5 video */}
      <video
        ref={videoRef}
        src={heroVideoSrc}
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        className="block h-full w-full object-cover object-center brightness-[1.12] contrast-[1.06] saturate-[1.08]"
      />

      {/* Light, localized scrim behind typography only so the showroom remains bright and vibrant */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(0deg,rgba(12,11,10,0.56)_0%,rgba(12,11,10,0.22)_26%,rgba(12,11,10,0)_46%)] md:bg-[linear-gradient(90deg,rgba(12,11,10,0.44)_0%,rgba(12,11,10,0.18)_28%,rgba(12,11,10,0)_50%)]"
      />

      {/* Luxury Left-Aligned Editorial Typography (fixed & visible throughout hero animation) */}
      <div className="absolute inset-0 z-20 mx-auto flex max-w-[1400px] items-end md:items-center px-6 pb-7 pt-24 md:px-12 md:pb-0 md:pt-14">
        <div className="max-w-[320px] sm:max-w-[390px] md:max-w-[440px]">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[1.75rem] sm:text-4xl md:text-[3.1rem] lg:text-[3.5rem] tracking-[0.11em] text-[#FAF8F4] uppercase leading-[1.08] font-normal [text-shadow:0_2px_18px_rgba(0,0,0,0.55)]"
          >
            The Art of Immersion
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2 sm:mt-3 font-editorial text-base sm:text-xl md:text-[1.4rem] italic tracking-[0.03em] text-[#F3ECE0] [text-shadow:0_1px_12px_rgba(0,0,0,0.6)]"
          >
            Where Luxury Meets Everyday Living.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.85, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2.5 sm:mt-4 text-[11.5px] sm:text-sm leading-relaxed font-light tracking-[0.02em] text-[#FAF8F4]/95 max-w-[36ch] [text-shadow:0_1px_12px_rgba(0,0,0,0.65)]"
          >
            Discover thoughtfully curated bath spaces, premium fittings, and timeless designs that transform everyday rituals into extraordinary experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.85, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 sm:mt-7"
          >
            <button
              onClick={onExplore}
              className="group inline-flex items-center gap-3.5 border border-[#FAF8F4]/80 bg-[#0D0C0A]/25 backdrop-blur-[2px] px-5 py-2.5 sm:px-7 sm:py-3.5 text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-[#FAF8F4] transition-all duration-300 hover:bg-[#FAF8F4] hover:text-[#141311] hover:border-[#FAF8F4] cursor-pointer [text-shadow:0_1px_8px_rgba(0,0,0,0.45)]"
            >
              <span>Explore Our Collection</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
