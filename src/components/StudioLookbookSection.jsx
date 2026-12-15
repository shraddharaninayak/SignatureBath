import { useEffect, useRef, useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { STUDIO_VIDEO_REELS } from '../data/studioData'

function VideoLookbookCard({ item }) {
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const vid = videoRef.current
    if (!vid) return
    vid.muted = true
    const playPromise = vid.play()
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setIsPlaying(false)
      })
    }
  }, [])

  const togglePlay = () => {
    const vid = videoRef.current
    if (!vid) return
    if (vid.paused) {
      vid
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false))
    } else {
      vid.pause()
      setIsPlaying(false)
    }
  }

  const toggleMute = () => {
    const vid = videoRef.current
    if (!vid) return
    const nextMuted = !isMuted
    vid.muted = nextMuted
    setIsMuted(nextMuted)
  }

  return (
    <article className="flex-none w-[74%] sm:w-[44%] lg:w-auto snap-start flex flex-col">
      {/* Tall Vertical 9:14 Video Frame */}
      <div className="relative aspect-[9/14] w-full overflow-hidden bg-[#EAE7E1]">
        <video
          ref={videoRef}
          src={item.video}
          poster={item.poster}
          autoPlay
          muted={isMuted}
          loop
          playsInline
          preload="auto"
          onLoadedData={() => setIsLoaded(true)}
          onClick={togglePlay}
          aria-label={`${item.tag}: ${item.title}`}
          className={`h-full w-full object-cover object-center cursor-pointer transition-opacity duration-500 ${
            isLoaded ? 'opacity-100' : 'opacity-90'
          }`}
        />

        {/* Minimal Top-Right Play/Pause & Mute/Unmute Controls (LUSSO Reference) */}
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? `Pause ${item.title}` : `Play ${item.title}`}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-black/50 backdrop-blur-[2px] text-white transition-colors hover:bg-black/75 focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5 fill-white stroke-white" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-white stroke-white ml-0.5" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? `Unmute ${item.title}` : `Mute ${item.title}`}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-black/50 backdrop-blur-[2px] text-white transition-colors hover:bg-black/75 focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
          >
            {isMuted ? (
              <VolumeX className="w-3.5 h-3.5 stroke-[1.75]" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 stroke-[1.75]" />
            )}
          </button>
        </div>
      </div>

      {/* Pure Editorial Caption (No Pricing, No Cart Buttons) */}
      <div className="mt-3 px-0.5">
        <span className="block font-ui text-[9.5px] font-medium tracking-[0.16em] uppercase text-[#6B6660]">
          {item.tag}
        </span>
        <p className="mt-1 text-xs font-normal text-[#1A1917] leading-snug">
          {item.title}
        </p>
      </div>
    </article>
  )
}

export default function StudioLookbookSection() {
  const trackRef = useRef(null)

  const scrollTrack = (direction) => {
    const el = trackRef.current
    if (!el) return
    el.scrollBy({ left: el.clientWidth * 0.78 * direction, behavior: 'smooth' })
  }

  return (
    <section
      id="lookbook"
      aria-label="As Seen in the Studio"
      className="bg-[#FBFAF8] pt-8 pb-14 sm:pt-10 sm:pb-16"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-10">
        {/* Centered Header Stack */}
        <div className="text-center mb-8 sm:mb-10">
          <span className="block font-ui text-[10px] tracking-[0.18em] uppercase text-[#6B6660] mb-2">
            @SIGNATUREBATHSTUDIO
          </span>
          <h2 className="font-ui text-lg sm:text-xl font-medium tracking-[0.15em] uppercase text-[#1A1917]">
            As Seen In The Studio
          </h2>
          <p className="mt-2 text-xs sm:text-[13px] text-[#4A4640]">
            Real suites, real finishes. Explore our signature bathroom spaces
            and craftsmanship in motion.
          </p>
        </div>

        {/* 5-Column Vertical Video Cards on Desktop / Smooth Horizontal Scroll on Mobile */}
        <div className="relative">
          <button
            type="button"
            onClick={() => scrollTrack(-1)}
            aria-label="Previous studio video"
            className="lg:hidden flex absolute left-1 top-[42%] -translate-y-1/2 z-20 h-9 w-9 items-center justify-center rounded-full bg-white text-[#1A1917] shadow-md border border-[#E4E0D9] cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 stroke-[1.5]" />
          </button>

          <div
            ref={trackRef}
            className="flex lg:grid lg:grid-cols-5 gap-3.5 sm:gap-4 overflow-x-auto lg:overflow-visible no-scrollbar scroll-smooth snap-x snap-mandatory lg:snap-none"
          >
            {STUDIO_VIDEO_REELS.map((item) => (
              <VideoLookbookCard key={item.id} item={item} />
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollTrack(1)}
            aria-label="Next studio video"
            className="lg:hidden flex absolute right-1 top-[42%] -translate-y-1/2 z-20 h-9 w-9 items-center justify-center rounded-full bg-white text-[#1A1917] shadow-md border border-[#E4E0D9] cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 stroke-[1.5]" />
          </button>
        </div>
      </div>
    </section>
  )
}
