import { useState, useEffect, useRef, useCallback } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, ArrowRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import ThemeToggle from './ThemeToggle'

const links = [
  { to: '/', label: 'Start' },
  { to: '/detailing', label: 'Fahrzeug' },
  { to: '/preise', label: 'Preise' },
  { to: '/galerie', label: 'Galerie' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const [pendingNav, setPendingNav] = useState(null)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const menuRef = useRef(null)
  const closeBtnRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const activeIndex = links.findIndex((link) => link.to === pathname)

  const handleMouseLeave = useCallback(() => {
    setHoveredIndex(null)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
      const menu = menuRef.current
      if (!menu) return
      setTimeout(() => closeBtnRef.current?.focus(), 100)

      const focusable = menu.querySelectorAll(
        'a[href], button, input, textarea, select, details, [tabindex]:not([tabindex="-1"])'
      )
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      const handleKeyDown = (e) => {
        if (e.key !== 'Tab') return
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }

      menu.addEventListener('keydown', handleKeyDown)

      const handleEscape = (e) => {
        if (e.key === 'Escape') setMobileOpen(false)
      }
      document.addEventListener('keydown', handleEscape)

      return () => {
        menu.removeEventListener('keydown', handleKeyDown)
        document.removeEventListener('keydown', handleEscape)
        document.body.style.overflow = ''
      }
    } else {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  // Navigate after mobile menu exit animation completes
  useEffect(() => {
    if (!mobileOpen && pendingNav) {
      const timer = setTimeout(() => {
        navigate(pendingNav)
        setPendingNav(null)
      }, 300)
      return () => clearTimeout(timer)
    }
  }, [mobileOpen, pendingNav, navigate])

  return (
    <>
      <nav
        className={`fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-6xl border transition-all duration-500 z-[100] flex justify-between items-center px-5 md:px-6 rounded-2xl ${
          scrolled
            ? 'py-2.5 bg-white/90 dark:bg-surface-container/90 border-black/10 dark:border-white/10 shadow-lg shadow-black/5 dark:shadow-black/20 backdrop-blur-xl'
            : 'py-3.5 bg-white/80 dark:bg-surface-container/80 border-black/5 dark:border-white/5 backdrop-blur-md'
        }`}
      >
        <Link
          to="/"
          className="text-lg md:text-xl font-black tracking-[0.2em] uppercase font-headline text-zinc-900 dark:text-white transition-colors duration-300 hover:text-[#F56A6A] dark:hover:text-primary-container"
        >
          Detailer
        </Link>

        {/* Desktop Links with Hover Pill */}
        <div
          className="hidden md:flex items-center gap-1 relative"
          onMouseLeave={handleMouseLeave}
        >
          {links.map((link, index) => {
            const isActive = pathname === link.to
            const isHovered = hoveredIndex === index
            const showPill = isHovered || (hoveredIndex === null && isActive)

            return (
              <Link
                key={link.to}
                to={link.to}
                onMouseEnter={() => setHoveredIndex(index)}
                className={`relative font-headline uppercase tracking-widest text-[11px] font-bold transition-colors duration-300 px-3 py-2 rounded-lg ${
                  isActive && hoveredIndex === null
                    ? 'text-[#F56A6A] dark:text-primary-container'
                    : 'text-on-surface-variant dark:text-zinc-400'
                }`}
              >
                {/* Hover Pill Background */}
                {showPill && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-lg bg-black/5 dark:bg-white/5"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                {/* Active Indicator Dot */}
                {isActive && hoveredIndex === null && (
                  <motion.div
                    layoutId="nav-dot"
                    className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#F56A6A] dark:bg-primary-container"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            )
          })}
        </div>

        {/* Desktop Right Side */}
        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-black font-label-caps text-[10px] tracking-widest uppercase px-4 py-2 rounded-full hover:bg-[#F56A6A] dark:hover:bg-primary-container hover:text-white dark:hover:text-white transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-primary-container focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Kontakt
            <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            className="p-2 text-zinc-700 dark:text-zinc-300 focus-visible:ring-2 focus-visible:ring-primary-container focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-background"
            onClick={() => setMobileOpen(true)}
            aria-label="Menü öffnen"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            ref={menuRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            id="mobile-menu"
            className="fixed inset-0 z-[200] bg-white dark:bg-background flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Hauptnavigation"
          >
            {/* Mobile Header - matches nav bar layout so X aligns with hamburger */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="pt-4 border-b border-black/10 dark:border-white/10"
            >
              <div className="flex justify-between items-center w-[95%] max-w-6xl mx-auto px-5 py-3.5">
                <span className="text-lg font-black tracking-[0.2em] uppercase font-headline text-zinc-900 dark:text-white">
                  Detailer
                </span>
                <button
                  ref={closeBtnRef}
                  onClick={() => setMobileOpen(false)}
                  className="p-2 text-zinc-700 dark:text-zinc-300 hover:text-[#F56A6A] dark:hover:text-primary-container transition-colors focus-visible:ring-2 focus-visible:ring-primary-container focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-background"
                  aria-label="Menü schließen"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </motion.div>

            {/* Mobile Links */}
            <div className="flex-1 flex flex-col justify-center px-8 gap-2">
              {links.map((link, idx) => {
                const isActive = pathname === link.to
                return (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 40 }}
                    transition={{ delay: idx * 0.05 + 0.1, duration: 0.35, ease: 'easeOut' }}
                  >
                    <Link
                      to={link.to}
                      onClick={(e) => {
                        e.preventDefault()
                        setPendingNav(link.to)
                        setMobileOpen(false)
                      }}
                      className={`block font-headline uppercase tracking-widest text-2xl font-bold py-4 transition-colors relative ${
                        isActive
                          ? 'text-[#F56A6A] dark:text-primary-container'
                          : 'text-zinc-900 dark:text-white hover:text-[#F56A6A] dark:hover:text-primary-container'
                      }`}
                    >
                      {link.label}
                      {isActive && (
                        <motion.div
                          layoutId="mobile-nav-indicator"
                          className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-8 bg-[#F56A6A] dark:bg-primary-container rounded-full"
                          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                        />
                      )}
                    </Link>
                  </motion.div>
                )
              })}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 40 }}
                transition={{ delay: links.length * 0.05 + 0.1, duration: 0.35, ease: 'easeOut' }}
                className="mt-4"
              >
                <Link
                  to="/contact"
                  onClick={(e) => {
                    e.preventDefault()
                    setPendingNav('/contact')
                    setMobileOpen(false)
                  }}
                  className="group inline-flex items-center gap-3 bg-zinc-900 dark:bg-white text-white dark:text-black font-headline uppercase tracking-widest text-lg font-bold px-6 py-4 rounded-full hover:bg-[#F56A6A] dark:hover:bg-primary-container hover:text-white dark:hover:text-white transition-colors duration-300"
                >
                  Kontakt
                  <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </motion.div>
            </div>

            {/* Mobile Footer */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.35, duration: 0.3 }}
              className="p-8 border-t border-black/10 dark:border-white/10"
            >
              <ThemeToggle />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}