import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useReducedMotion from '../hooks/useReducedMotion'

const words = [
  'Fahrzeugaufbereitung',
  'Paint Correction',
  'Keramikbeschichtung',
]

export default function TextRotator() {
  const [index, setIndex] = useState(0)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [reducedMotion])

  if (reducedMotion) {
    return (
      <div className="h-12 md:h-20 overflow-hidden relative flex justify-center items-center">
        <span className="absolute font-headline text-3xl md:text-5xl text-[#F56A6A] dark:text-primary-container font-bold whitespace-nowrap">
          {words.join(' • ')}
        </span>
      </div>
    )
  }

  return (
    <div className="h-12 md:h-20 overflow-hidden relative flex justify-center items-center">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -24, opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          className="absolute font-headline text-3xl md:text-5xl text-[#F56A6A] dark:text-primary-container font-bold whitespace-nowrap"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  )
}
