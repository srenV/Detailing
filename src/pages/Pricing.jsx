import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Check, X, ArrowRight, ArrowDown } from 'lucide-react'
import SEO from '../components/SEO'
import useReducedMotion from '../hooks/useReducedMotion'
import { packages, addOns } from '../data/pricing'

function useCountUp(target, duration = 1200) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) {
      setCount(target)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const start = performance.now()
          const step = (now) => {
            const elapsed = now - start
            const progress = Math.min(elapsed / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(Math.round(eased * target))
            if (progress < 1) requestAnimationFrame(step)
          }
          requestAnimationFrame(step)
        }
      },
      { threshold: 0.3 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target, duration, reduced])

  return { count, ref }
}

function AnimatedPriceSmall({ price }) {
  const { count, ref } = useCountUp(Number(price), 1000)
  return (
    <span ref={ref} className="font-headline text-3xl text-zinc-900 dark:text-white">
      €{count}
    </span>
  )
}

const featureVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.04, duration: 0.35, ease: 'easeOut' },
  }),
}

function PackageCard({ pkg, animate = true }) {
  return (
    <div className={`glass-panel rounded-xl p-6 md:p-8 relative cursor-default transition-shadow duration-300 hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/30 h-full flex flex-col ${pkg.popular ? 'border-[#F56A6A] dark:border-primary-container ring-2 ring-[#F56A6A]/20 dark:ring-primary-container/20' : ''}`}>
      {pkg.popular && (
        <motion.span
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-3 left-1/2 -translate-x-1/2 font-label-caps text-label-caps bg-[#F56A6A] dark:bg-primary-container text-white px-4 py-1 rounded-full tracking-widest shadow-lg shadow-[#F56A6A]/30 dark:shadow-primary-container/30"
        >
          BELIEBT
        </motion.span>
      )}
      <h3 className="font-headline text-headline-md text-zinc-900 dark:text-white mb-1">{pkg.name}</h3>
      <p className="font-body text-body-md text-zinc-600 dark:text-on-surface-variant mb-2">{pkg.tagline}</p>
      <div className="mb-6">
        <AnimatedPriceSmall price={pkg.price} />
        <span className="font-body text-body-md text-zinc-600 dark:text-on-surface-variant ml-1">ab</span>
      </div>
      <ul className="space-y-3 mb-8 flex-grow">
        {pkg.features.map((feature, i) => (
          <motion.li
            key={feature.name}
            custom={i}
            variants={featureVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-20px' }}
            className="flex items-center gap-3"
          >
            {feature.included ? (
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 500, damping: 30, delay: i * 0.04 + 0.2 }}
              >
                <Check className="w-5 h-5 text-[#F56A6A] dark:text-primary-container flex-shrink-0" />
              </motion.span>
            ) : (
              <X className="w-5 h-5 text-zinc-300 dark:text-zinc-600 flex-shrink-0" />
            )}
            <span className={`font-body text-body-md ${feature.included ? 'text-zinc-900 dark:text-on-background' : 'text-zinc-400 dark:text-zinc-600 line-through'}`}>
              {feature.name}
            </span>
          </motion.li>
        ))}
      </ul>
      <Link
        to="/contact"
        className={`group inline-flex items-center justify-center gap-2 w-full font-label-caps text-label-caps tracking-widest uppercase px-6 py-3 rounded-full transition-colors mt-auto ${
          pkg.popular
            ? 'bg-[#F56A6A] dark:bg-primary-container text-white hover:bg-zinc-900 dark:hover:bg-white'
            : 'bg-zinc-900 dark:bg-white text-white dark:text-black hover:bg-[#F56A6A] dark:hover:bg-primary-container hover:text-white dark:hover:text-white'
        }`}
      >
        Anfragen
        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
      </Link>
    </div>
  )
}

function PackageCarousel({ packages }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [dragStartX, setDragStartX] = useState(null)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef(null)

  const handleDragStart = (e) => {
    const clientX = e.type.startsWith('touch') ? e.touches[0].clientX : e.clientX
    setDragStartX(clientX)
    setIsDragging(true)
  }

  const handleDragEnd = (e) => {
    if (dragStartX === null) return
    const clientX = e.type.startsWith('touch') ? e.changedTouches[0].clientX : e.clientX
    const diff = clientX - dragStartX
    if (Math.abs(diff) > 50) {
      if (diff < 0 && activeIndex < packages.length - 1) {
        setActiveIndex((i) => i + 1)
      } else if (diff > 0 && activeIndex > 0) {
        setActiveIndex((i) => i - 1)
      }
    }
    setDragStartX(null)
    setIsDragging(false)
  }

  return (
    <div className="md:hidden">
      <div
        ref={containerRef}
        className="overflow-hidden"
        onTouchStart={handleDragStart}
        onTouchEnd={handleDragEnd}
        onMouseDown={handleDragStart}
        onMouseUp={handleDragEnd}
        onMouseLeave={() => { if (isDragging) { setDragStartX(null); setIsDragging(false) } }}
        style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
      >
        <motion.div
          className="flex"
          animate={{ x: `-${activeIndex * 100}%` }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
          {packages.map((pkg) => (
            <div key={pkg.id} className="w-full flex-shrink-0 px-4">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                <PackageCard pkg={pkg} />
              </motion.div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Dots + Arrows */}
      <div className="flex items-center justify-center gap-3 mt-6">
        <button
          onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
          disabled={activeIndex === 0}
          className="w-9 h-9 rounded-full border border-black/10 dark:border-white/20 flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:bg-black/5 dark:hover:bg-white/5 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          aria-label="Vorheriges Paket"
        >
          <ArrowDown className="w-4 h-4 rotate-90" />
        </button>
        <div className="flex gap-2">
          {packages.map((pkg, i) => (
            <button
              key={pkg.id}
              onClick={() => setActiveIndex(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === activeIndex
                  ? 'w-6 bg-[#F56A6A] dark:bg-primary-container'
                  : 'w-2 bg-zinc-300 dark:bg-zinc-600 hover:bg-zinc-400 dark:hover:bg-zinc-500'
              }`}
              aria-label={`${pkg.name} Paket`}
            />
          ))}
        </div>
        <button
          onClick={() => setActiveIndex((i) => Math.min(packages.length - 1, i + 1))}
          disabled={activeIndex === packages.length - 1}
          className="w-9 h-9 rounded-full border border-black/10 dark:border-white/20 flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:bg-black/5 dark:hover:bg-white/5 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          aria-label="Nächstes Paket"
        >
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

export default function Pricing() {
  return (
    <>
      <SEO
        title="Preise & Pakete"
        description="Transparente Preise für Premium-Fahrzeugaufbereitung. Von der Basis-Wäsche bis zum Keramik-Paket – Ihr Fahrzeug in besten Händen."
      />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex-grow flex flex-col gap-stack-lg pb-stack-lg"
      >
        {/* Hero Section */}
        <section className="relative min-h-[80vh] md:min-h-[921px] flex flex-col justify-center items-center px-4 md:px-margin-edge">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#f5f5f5]/40 via-[60%] to-[#f5f5f5] dark:from-transparent dark:via-[#101417]/40 dark:via-[60%] dark:to-[#101417]"></div>
            <div className="absolute inset-0 opacity-10 dark:opacity-20 bg-[url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center grayscale"></div>
          </div>

          <div className="z-10 text-center max-w-4xl mx-auto mt-20 min-w-0 px-4">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-label-caps text-label-caps text-[#F56A6A] dark:text-primary-container tracking-widest block mb-4"
            >
              PREISE & PAKETE
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-headline text-headline-xl text-zinc-900 dark:text-white mb-6"
            >
              Investition in Perfektion.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-body text-body-lg text-zinc-600 dark:text-on-surface-variant max-w-2xl mx-auto mb-12"
            >
              Transparente Preise. Premium-Leistungen. Ihr Fahrzeug in besten Händen.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <a
                href="#pakete"
                className="inline-flex items-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-black font-label-caps text-label-caps px-6 md:px-8 py-3 md:py-4 rounded-full hover:bg-[#F56A6A] dark:hover:bg-primary-container hover:text-white dark:hover:text-white transition-colors tracking-widest uppercase"
              >
                Pakete entdecken
                <ArrowDown className="w-4 h-4" />
              </a>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 border border-zinc-900 dark:border-white text-zinc-900 dark:text-white font-label-caps text-label-caps px-6 md:px-8 py-3 md:py-4 rounded-full hover:bg-zinc-900 dark:hover:bg-white hover:text-white dark:hover:text-black transition-colors tracking-widest uppercase"
              >
                Kontakt aufnehmen
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Package Detail Comparison */}
        <section id="pakete" className="max-w-container mx-auto px-4 md:px-margin-edge">
          <div className="mb-stack-md text-center">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-label-caps text-label-caps text-[#F56A6A] dark:text-primary-container tracking-widest block mb-4"
            >
              LEISTUNGSVERGLEICH
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-headline text-headline-lg text-zinc-900 dark:text-white mb-3"
            >
              Was ist enthalten?
            </motion.h2>
          </div>

          {/* Mobile: Swipeable Carousel */}
          <PackageCarousel packages={packages} />

          {/* Desktop: Grid */}
          <div className="hidden md:grid md:grid-cols-3 gap-gutter">
            {packages.map((pkg, idx) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                <PackageCard pkg={pkg} />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Add-on Services */}
        <section className="max-w-container mx-auto px-4 md:px-margin-edge">
          <div className="mb-stack-md text-center">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-label-caps text-label-caps text-[#F56A6A] dark:text-primary-container tracking-widest block mb-4"
            >
              ERGÄNZENDE LEISTUNGEN
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-headline text-headline-lg text-zinc-900 dark:text-white mb-3"
            >
              Einzelleistungen.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-body text-body-md text-zinc-600 dark:text-on-surface-variant max-w-xl mx-auto"
            >
              Ergänzen Sie Ihr Paket oder buchen Sie Einzelleistungen nach Bedarf.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            {addOns.map((addon, idx) => {
              const Icon = addon.icon
              return (
                <motion.div
                  key={addon.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="glass-panel rounded-xl p-6 md:p-8 flex flex-col justify-between hover:border-[#F56A6A]/30 dark:hover:border-primary-container/50 hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/30 transition-all duration-300 group"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <motion.div
                        whileHover={{ scale: 1.15, rotate: 5 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                        className="w-10 h-10 rounded-full border border-black/10 dark:border-white/20 flex items-center justify-center bg-white/50 dark:bg-transparent"
                      >
                        <Icon className="w-5 h-5 text-[#F56A6A] dark:text-primary-container" />
                      </motion.div>
                      <h3 className="font-headline text-headline-md text-zinc-900 dark:text-white">{addon.name}</h3>
                    </div>
                    <p className="font-body text-body-md text-zinc-600 dark:text-on-surface-variant mb-6">{addon.description}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-label-caps text-label-caps text-[#F56A6A] dark:text-primary-container tracking-widest border border-[#F56A6A]/30 dark:border-primary-container/30 px-3 py-1 rounded-full">
                      AB €{addon.price}
                    </span>
                    <Link
                      to="/contact"
                      className="group/link inline-flex items-center gap-2 text-[#F56A6A] dark:text-primary-container font-label-caps text-label-caps tracking-widest transition-all"
                    >
                      Anfragen
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-1" />
                    </Link>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-container mx-auto px-4 md:px-margin-edge">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel-strong rounded-xl p-8 md:p-12 text-center relative overflow-hidden"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-96 md:h-96 bg-[#F56A6A]/10 dark:bg-primary-container/10 rounded-full blur-[100px] pointer-events-none"></div>
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="font-headline text-headline-lg text-zinc-900 dark:text-white mb-4">
                Bereit für Premium-Fahrzeugpflege?
              </h2>
              <p className="font-body text-body-lg text-zinc-600 dark:text-on-surface-variant mb-4">
                Fragen Sie jetzt unverbindlich an – wir finden gemeinsam das passende Paket für Ihr Fahrzeug.
              </p>
              <p className="font-body text-body-md text-zinc-500 dark:text-on-surface-variant/60 mb-8">
                Alle Preise sind Richtwerte. Genauer Preis nach Besichtigung vor Ort.
              </p>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-black font-label-caps text-label-caps px-6 md:px-10 py-4 md:py-5 rounded-full hover:bg-zinc-700 dark:hover:bg-gray-200 transition-colors tracking-widest uppercase"
              >
                Kontakt aufnehmen
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </section>
      </motion.main>
    </>
  )
}