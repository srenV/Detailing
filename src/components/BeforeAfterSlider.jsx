import { useState, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

function BeforeAfterSlide({ beforeImage, afterImage, beforeLabel = 'VORHER', afterLabel = 'NACHHER' }) {
  const [sliderPosition, setSliderPosition] = useState(50)
  const containerRef = useRef(null)
  const isDragging = useRef(false)

  const handleMove = useCallback((clientX) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width))
    const percent = (x / rect.width) * 100
    setSliderPosition(percent)
  }, [])

  const handleMouseDown = () => { isDragging.current = true }
  const handleMouseUp = () => { isDragging.current = false }
  const handleMouseMove = (e) => { if (isDragging.current) handleMove(e.clientX) }
  const handleTouchMove = (e) => { handleMove(e.touches[0].clientX) }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setSliderPosition((p) => Math.max(0, p - 5))
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      setSliderPosition((p) => Math.min(100, p + 5))
    } else if (e.key === 'Home') {
      e.preventDefault()
      setSliderPosition(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      setSliderPosition(100)
    }
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[16/9] overflow-hidden rounded-lg border border-black/5 dark:border-white/10 cursor-ew-resize select-none"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleMouseUp}
    >
      {/* Nachher (Hintergrund) */}
      <img src={afterImage} alt="Nachher" className="absolute inset-0 w-full h-full object-cover" />

      {/* Vorher (durch Sliderposition beschnitten) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <img src={beforeImage} alt="Vorher" className="absolute inset-0 w-full h-full object-cover" />
      </div>

      {/* Slider-Linie & Griff */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)]"
        style={{ left: `${sliderPosition}%` }}
        onMouseDown={handleMouseDown}
        onTouchStart={handleMouseDown}
      >
        <div
          role="slider"
          tabIndex={0}
          aria-valuenow={Math.round(sliderPosition)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Vorher-Nachher Vergleich"
          onKeyDown={handleKeyDown}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg cursor-grab active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-[#F56A6A] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
        >
          <ChevronLeft className="w-4 h-4 text-zinc-900 -mr-1" />
          <ChevronRight className="w-4 h-4 text-zinc-900 -ml-1" />
        </div>
      </div>

      {/* Labels */}
      <span className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm text-white px-3 py-1 rounded text-xs font-label-caps tracking-widest">
        {beforeLabel}
      </span>
      <span className="absolute top-4 right-4 bg-[#F56A6A]/80 backdrop-blur-sm text-white px-3 py-1 rounded text-xs font-label-caps tracking-widest">
        {afterLabel}
      </span>
    </div>
  )
}

export default function BeforeAfterSlider({ pairs }) {
  const [index, setIndex] = useState(0)

  if (!pairs?.length) return null

  const goNext = () => setIndex((i) => (i + 1) % pairs.length)
  const goPrev = () => setIndex((i) => (i - 1 + pairs.length) % pairs.length)

  return (
    <div className="w-full">
      <motion.div
        key={index}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
      >
        <BeforeAfterSlide
          beforeImage={pairs[index].before}
          afterImage={pairs[index].after}
        />
      </motion.div>

      {pairs.length > 1 && (
        <div className="flex items-center justify-between mt-4 gap-4">
          <button
            onClick={goPrev}
            className="w-10 h-10 rounded-full border border-black/10 dark:border-white/20 flex items-center justify-center text-zinc-900 dark:text-white hover:bg-zinc-900 dark:hover:bg-white hover:text-white dark:hover:text-black transition-colors"
            aria-label="Vorheriges"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex gap-2">
            {pairs.map((pair, i) => (
              <button
                key={pair.before}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  i === index ? 'bg-[#F56A6A] w-6' : 'bg-zinc-300 dark:bg-zinc-600 w-2 hover:bg-zinc-400'
                }`}
                aria-label={`Vergleich ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={goNext}
            className="w-10 h-10 rounded-full border border-black/10 dark:border-white/20 flex items-center justify-center text-zinc-900 dark:text-white hover:bg-zinc-900 dark:hover:bg-white hover:text-white dark:hover:text-black transition-colors"
            aria-label="Nächstes"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  )
}
