import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SEO from '../components/SEO'
import Lightbox from '../components/Lightbox'
import { categories, galleryImages } from '../data/gallery'

const categoryVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.3 },
  }),
}

const imageVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: i * 0.04, duration: 0.4, ease: 'easeOut' },
  }),
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } },
}

export default function Galerie() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [lightboxIndex, setLightboxIndex] = useState(-1)

  const filteredImages = activeCategory === 'all'
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeCategory)

  const handleCategoryChange = useCallback((id) => {
    setActiveCategory(id)
  }, [])

  return (
    <>
      <SEO
        title="Galerie"
        description="Einblicke in unsere Arbeit – Vorher & Nachher, Exterieur und Interieur Aufbereitung in professioneller Qualität."
      />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex-grow flex flex-col gap-stack-lg pb-stack-lg"
      >
        {/* Hero */}
        <section className="relative min-h-[60vh] md:min-h-[700px] flex flex-col justify-center items-center px-4 md:px-margin-edge">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#f5f5f5]/40 via-[60%] to-[#f5f5f5] dark:from-transparent dark:via-[#101417]/40 dark:via-[60%] dark:to-[#101417]"></div>
            <div className="absolute inset-0 opacity-10 dark:opacity-20 bg-[url('https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center grayscale"></div>
          </div>

          <div className="z-10 text-center max-w-4xl mx-auto mt-20 min-w-0 px-4">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-label-caps text-label-caps text-[#F56A6A] dark:text-primary-container tracking-widest block mb-4"
            >
              GALERIE
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-headline text-headline-xl text-zinc-900 dark:text-white mb-6"
            >
              Ergebnisse. Die sprechen.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-body text-body-lg text-zinc-600 dark:text-on-surface-variant max-w-2xl mx-auto"
            >
              Einblicke in unsere Arbeit – von der Paint Correction bis zur Keramikbeschichtung.
            </motion.p>
          </div>
        </section>

        {/* Filter + Gallery */}
        <section className="max-w-container mx-auto px-4 md:px-margin-edge">
          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap justify-center gap-2 mb-stack-md"
          >
            {categories.map((cat, i) => (
              <motion.button
                key={cat.id}
                custom={i}
                variants={categoryVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                onClick={() => handleCategoryChange(cat.id)}
                className={`font-label-caps text-label-caps tracking-widest uppercase px-4 py-2 rounded-full transition-colors duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-[#F56A6A] dark:bg-primary-container text-white'
                    : 'bg-transparent border border-black/10 dark:border-white/20 text-zinc-700 dark:text-zinc-300 hover:border-[#F56A6A]/50 dark:hover:border-primary-container/50 hover:text-[#F56A6A] dark:hover:text-primary-container'
                }`}
                aria-pressed={activeCategory === cat.id}
              >
                {cat.label}
              </motion.button>
            ))}
          </motion.div>

          {/* Masonry Gallery */}
          <div className="columns-1 sm:columns-2 lg:columns-3">
            <AnimatePresence mode="popLayout">
              {filteredImages.map((img, i) => (
                <motion.div
                  key={img.id}
                  custom={i}
                  variants={imageVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  layout
                  className="break-inside-avoid mb-4"
                >
                  <button
                    onClick={() => setLightboxIndex(i)}
                    className="w-full group relative overflow-hidden rounded-xl cursor-pointer focus-visible:ring-2 focus-visible:ring-primary-container focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    aria-label={`Bild öffnen: ${img.alt}`}
                  >
                    <div className="relative overflow-hidden rounded-xl">
                      <img
                        src={img.src}
                        alt={img.alt}
                        loading="lazy"
                        className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white font-label-caps text-label-caps tracking-widest uppercase">
                          Ansehen
                        </span>
                      </div>
                      {/* Category Badge */}
                      <span className="absolute top-3 left-3 font-label-caps text-[10px] tracking-widest uppercase bg-black/50 backdrop-blur-sm text-white px-2 py-1 rounded-full">
                        {categories.find((c) => c.id === img.category)?.label}
                      </span>
                    </div>
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </section>

        {/* CTA */}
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
                Ihr Fahrzeug als nächstes?
              </h2>
              <p className="font-body text-body-lg text-zinc-600 dark:text-on-surface-variant mb-8">
                Lassen Sie uns gemeinsam das passende Paket für Ihr Fahrzeug finden.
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

      {/* Lightbox */}
      <Lightbox
        images={filteredImages.map((img) => img.src)}
        isOpen={lightboxIndex >= 0}
        onClose={() => setLightboxIndex(-1)}
        startIndex={lightboxIndex >= 0 ? lightboxIndex : 0}
      />
    </>
  )
}