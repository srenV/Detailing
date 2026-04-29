import { motion } from 'framer-motion'
import useReducedMotion from '../hooks/useReducedMotion'

export default function PageTransition({ children }) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      className="flex-grow flex flex-col"
      initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : -16 }}
      transition={{ duration: reducedMotion ? 0 : 0.4, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
