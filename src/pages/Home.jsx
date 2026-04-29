import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, Shield, Eye, ArrowRight, ArrowDown, Check } from 'lucide-react'
import TextRotator from '../components/TextRotator'
import SEO from '../components/SEO'

const highlights = [
  {
    icon: Sparkles,
    title: 'Showroom-Finish',
    desc: 'Mehrstufige Lackkorrektur und Politur für brillanten Glanz.',
  },
  {
    icon: Shield,
    title: 'Keramikschutz',
    desc: 'Langfristiger Schutz vor Umwelteinflüssen und UV-Strahlen.',
  },
  {
    icon: Eye,
    title: 'Detailverliebt',
    desc: 'Jeder Winkel – vom Innenraum bis zum Motorraum.',
  },
]

const priceTeaser = [
  { name: 'Essential', price: '€149', tagline: 'Basis-Aufbereitung' },
  { name: 'Performance', price: '€349', tagline: 'Vollaufbereitung', popular: true },
  { name: 'Prestige', price: '€799', tagline: 'Premium-Paket' },
]

export default function Home() {
  return (
    <>
      <SEO
        title="Start"
        description="Detailer – Premium-Fahrzeugaufbereitung und Keramikbeschichtung. Ihr Partner für erstklassige Fahrzeugpflege."
      />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex-grow flex flex-col gap-stack-lg"
      >
        {/* Hero Section */}
        <section className="relative min-h-[80vh] md:min-h-[921px] flex flex-col justify-center items-center px-4 md:px-margin-edge">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#f5f5f5]/40 via-[60%] to-[#f5f5f5] dark:from-transparent dark:via-[#101417]/40 dark:via-[60%] dark:to-[#101417]"></div>
            <div className="absolute inset-0 opacity-10 dark:opacity-20 bg-[url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#F56A6A]/5 dark:bg-primary-container/5 rounded-full blur-[150px] pointer-events-none"></div>
          </div>
          <div className="z-10 text-center max-w-4xl mx-auto mt-20 min-w-0 px-4">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-label-caps text-label-caps text-[#F56A6A] dark:text-primary-container tracking-widest block mb-4"
            >
              PREMIUM FAHRZEUGPFLEGE
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-headline text-headline-xl text-zinc-900 dark:text-white mb-4"
            >
              Ihr Fahrzeug. Unser Anspruch.
            </motion.h1>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="mb-12"
            >
              <TextRotator />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                to="/preise"
                className="group inline-flex items-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-black font-label-caps text-label-caps px-6 md:px-8 py-3 md:py-4 rounded-full hover:bg-[#F56A6A] dark:hover:bg-primary-container hover:text-white dark:hover:text-white transition-colors tracking-widest uppercase"
              >
                Pakete ansehen
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/detailing"
                className="inline-flex items-center gap-2 border border-zinc-900 dark:border-white text-zinc-900 dark:text-white font-label-caps text-label-caps px-6 md:px-8 py-3 md:py-4 rounded-full hover:bg-zinc-900 dark:hover:bg-white hover:text-white dark:hover:text-black transition-colors tracking-widest uppercase"
              >
                Leistungen entdecken
                <ArrowDown className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* USP Highlights */}
        <section id="services" className="px-4 md:px-margin-edge py-stack-lg max-w-container mx-auto w-full relative z-20">
          <div className="mb-stack-md text-center">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-label-caps text-label-caps text-[#F56A6A] dark:text-primary-container tracking-widest block mb-4"
            >
              WARUM DETAILER
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-headline text-headline-lg text-zinc-900 dark:text-white mb-3"
            >
              Akribisch. Präzise. Kompromisslos.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="font-body text-body-md text-zinc-600 dark:text-on-surface-variant max-w-xl mx-auto"
            >
              Jedes Fahrzeug verdient individuelle Pflege. Wir liefern Ergebnisse, die sprechen.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {highlights.map((item, idx) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="glass-panel rounded-xl p-6 md:p-8 text-center hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/30 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-full border border-black/10 dark:border-white/20 flex items-center justify-center bg-white/50 dark:bg-transparent mx-auto mb-5">
                    <Icon className="w-5 h-5 text-[#F56A6A] dark:text-primary-container" />
                  </div>
                  <h3 className="font-headline text-headline-md text-zinc-900 dark:text-white mb-2">{item.title}</h3>
                  <p className="font-body text-body-md text-zinc-600 dark:text-on-surface-variant">{item.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </section>

        {/* Pricing Teaser */}
        <section className="px-4 md:px-margin-edge max-w-container mx-auto w-full">
          <div className="mb-stack-md text-center">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-label-caps text-label-caps text-[#F56A6A] dark:text-primary-container tracking-widest block mb-4"
            >
              PREISE & PAKETE
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-headline text-headline-lg text-zinc-900 dark:text-white mb-3"
            >
              Transparent. Fair. Premium.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="font-body text-body-md text-zinc-600 dark:text-on-surface-variant max-w-xl mx-auto"
            >
              Vom Basis-Paket bis zur Komplett-Aufbereitung – wählen Sie Ihr passendes Paket.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {priceTeaser.map((pkg, idx) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`glass-panel rounded-xl p-6 md:p-8 text-center relative cursor-default hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/30 transition-all duration-300 ${pkg.popular ? 'border-[#F56A6A] dark:border-primary-container ring-2 ring-[#F56A6A]/20 dark:ring-primary-container/20' : ''}`}
              >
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
                <p className="font-body text-body-md text-zinc-600 dark:text-on-surface-variant mb-4">{pkg.tagline}</p>
                <span className="font-headline text-3xl md:text-4xl text-zinc-900 dark:text-white">{pkg.price}</span>
                <span className="font-body text-body-md text-zinc-600 dark:text-on-surface-variant ml-1">ab</span>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-8"
          >
            <Link
              to="/preise"
              className="group inline-flex items-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-black font-label-caps text-label-caps px-6 md:px-8 py-3 md:py-4 rounded-full hover:bg-[#F56A6A] dark:hover:bg-primary-container hover:text-white dark:hover:text-white transition-colors tracking-widest uppercase"
            >
              Alle Pakete ansehen
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </section>

        {/* Detailing Link Section */}
        <section className="px-4 md:px-margin-edge max-w-container mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel rounded-xl overflow-hidden group hover:border-[#F56A6A]/30 dark:hover:border-primary-container/50 hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/30 transition-all duration-300"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
              <div className="relative h-[280px] md:h-[400px] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80"
                  alt="Fahrzeugaufbereitung"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#f5f5f5]/80 dark:to-[#101417]/80"></div>
              </div>
              <div className="relative z-10 flex flex-col justify-center p-6 md:p-10">
                <span className="font-label-caps text-label-caps text-[#F56A6A] dark:text-primary-container tracking-widest block mb-4">
                  FAHRZEUGAUFBEREITUNG
                </span>
                <h2 className="font-headline text-headline-lg text-zinc-900 dark:text-on-background mb-4">
                  Showroom-Qualität. Jedes Mal.
                </h2>
                <p className="font-body text-body-md text-zinc-600 dark:text-on-surface-variant mb-6">
                  Lackkorrektur, Keramikbeschichtung, Innenraum-Tiefenreinigung – entdecken Sie unsere Leistungen im Detail.
                </p>
                <div className="space-y-2 mb-8">
                  {['Paint Correction', 'Keramikbeschichtung', 'Innenraumreinigung', 'Bring & Abholservice'].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#F56A6A] dark:text-primary-container flex-shrink-0" />
                      <span className="font-body text-body-md text-zinc-700 dark:text-on-surface-variant">{item}</span>
                    </div>
                  ))}
                </div>
                <Link
                  to="/detailing"
                  className="group/link inline-flex items-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-black font-label-caps text-label-caps px-6 py-3 rounded-full hover:bg-[#F56A6A] dark:hover:bg-primary-container hover:text-white dark:hover:text-white transition-colors tracking-widest uppercase w-fit"
                >
                  Zu den Leistungen
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-1" />
                </Link>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Kontakt CTA */}
        <section className="px-4 md:px-margin-edge py-stack-lg max-w-container mx-auto w-full">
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
              <p className="font-body text-body-lg text-zinc-600 dark:text-on-surface-variant mb-8">
                Von der Basis-Wäsche bis zur Komplett-Aufbereitung – wir beraten Sie gerne persönlich.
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