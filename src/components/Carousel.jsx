import { useState, useEffect, useCallback, useRef } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import useReducedMotion from '../hooks/useReducedMotion'

export default function Carousel({ images, autoPlay = true, interval = 4000, onImageClick }) {
  const [index, setIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(autoPlay)
  const timerRef = useRef(null)
  const reducedMotion = useReducedMotion()

  const goNext = useCallback(() => {
    setIndex((i) => (i + 1) % images.length)
  }, [images.length])

  const goPrev = useCallback(() => {
    setIndex((i) => (i - 1 + images.length) % images.length)
  }, [images.length])

  const goTo = useCallback((i) => {
    setIndex(i)
  }, [])

  useEffect(() => {
    if (!isPlaying || reducedMotion) {
      if (timerRef.current) clearInterval(timerRef.current)
      return
    }
    timerRef.current = setInterval(goNext, interval)
    return () => clearInterval(timerRef.current)
  }, [isPlaying, interval, goNext, reducedMotion])

  return (
    <div className="relative w-full overflow-hidden rounded-xl group">
      {/* Viewport */}
      <div className="relative aspect-[16/10] md:aspect-[16/9] w-full bg-zinc-200 dark:bg-zinc-800">
        <motion.div
          className="flex h-full"
          style={{ width: `${images.length * 100}%` }}
          animate={{ x: `${-index * (100 / images.length)}%` }}
          transition={{ duration: reducedMotion ? 0 : 0.5, ease: 'easeInOut' }}
        >
          {images.map((src, i) => (
            <div
              key={src}
              className="h-full flex-shrink-0 cursor-pointer"
              style={{ width: `${100 / images.length}%` }}
              onClick={() => onImageClick?.(i)}
            >
              <img
                src={src}
                alt={`Bild ${i + 1}`}
                className="w-full h-full object-cover"
                loading={i === 0 ? 'eager' : 'lazy'}
              />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Controls */}
      <button
        onClick={goPrev}
        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/30 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity hover:bg-black/50"
        aria-label="Vorheriges"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={goNext}
        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/30 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity hover:bg-black/50"
        aria-label="Nächstes"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Play/Pause */}
      <button
        onClick={() => setIsPlaying((p) => !p)}
        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/30 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity hover:bg-black/50"
        aria-label={isPlaying ? 'Pause' : 'Abspielen'}
      >
        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`h-2 rounded-full transition-all ${
              i === index ? 'bg-white w-6' : 'bg-white/50 w-2 hover:bg-white/80'
            }`}
            aria-label={`Gehe zu Bild ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
