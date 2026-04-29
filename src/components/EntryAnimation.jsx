import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function EntryAnimation() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const hasPlayed = sessionStorage.getItem('detailer-entry-played')
    if (!hasPlayed && !prefersReduced) {
      setShow(true)
      sessionStorage.setItem('detailer-entry-played', 'true')
    }
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#101417]"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [0.8, 1, 1, 1.6],
            }}
            transition={{
              duration: 2.5,
              times: [0, 0.15, 0.8, 1],
              ease: 'easeInOut',
            }}
            onAnimationComplete={() => setShow(false)}
            className="text-center"
          >
            <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-[0.2em] text-white uppercase">
              Detailer
            </h1>
            <p className="mt-4 text-label-caps text-white/60 tracking-[0.3em]">
              Premium Services
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
