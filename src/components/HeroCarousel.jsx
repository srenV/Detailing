import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useReducedMotion from '../hooks/useReducedMotion'

export default function HeroCarousel({ images, interval = 5000 }) {
  const [index, setIndex] = useState(0)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!images?.length || reducedMotion) return
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % images.length)
    }, interval)
    return () => clearInterval(timer)
  }, [images?.length, interval, reducedMotion])

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 opacity-10 dark:opacity-30">
        <AnimatePresence mode="sync">
          <motion.img
            key={index}
            src={images[index]}
            alt=""
            className="absolute inset-0 w-full h-full object-cover grayscale"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 1.2, ease: 'easeInOut' }}
          />
        </AnimatePresence>
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#f5f5f5]/40 via-[60%] to-[#f5f5f5] dark:from-transparent dark:via-[#101417]/40 dark:via-[60%] dark:to-[#101417]" />
    </div>
  )
}
