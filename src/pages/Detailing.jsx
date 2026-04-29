import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Truck, Shield, Clock, MapPin, ArrowRight } from 'lucide-react'
import HeroCarousel from '../components/HeroCarousel'
import BeforeAfterSlider from '../components/BeforeAfterSlider'
import SEO from '../components/SEO'

const galleryImages = [
  'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=1200&q=80',
]

const beforeAfterPairs = [
  {
    before: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80',
    after: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    before: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0afa?auto=format&fit=crop&w=1200&q=80',
    after: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1200&q=80',
  },
]

export default function Detailing() {
  return (
    <>
      <SEO
        title="Fahrzeugaufbereitung"
        description="Premium-Fahrzeugaufbereitung mit Showroom-Finish. Lackkorrektur, Keramikbeschichtung und Interieur-Restauration."
      />
      <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="flex-grow flex flex-col gap-stack-lg pb-stack-lg"
    >
      {/* Hero */}
      <section className="relative min-h-[80vh] md:min-h-[921px] flex flex-col justify-center items-center px-4 md:px-margin-edge">
        <HeroCarousel images={galleryImages} interval={6000} />
        <div className="z-10 text-center max-w-4xl mx-auto mt-20 min-w-0 px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-headline text-headline-xl text-zinc-900 dark:text-on-background mb-6 break-words"
          >
            FAHRZEUG&shy;AUFBEREITUNG
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-body text-body-lg text-zinc-600 dark:text-on-surface-variant max-w-2xl mx-auto mb-4"
          >
            Akribische Detailgenauigkeit. Wir restaurieren, schützen und heben das Äußere Ihres Fahrzeugs auf Showroom-Niveau.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6"
          >
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-black px-6 md:px-8 py-3 md:py-4 font-label-caps text-label-caps rounded-full hover:bg-[#F56A6A] dark:hover:bg-primary-container hover:text-white dark:hover:text-white transition-colors tracking-widest uppercase"
            >
              ANFRAGE STELLEN
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Vorher / Nachher */}
      <section className="max-w-container mx-auto px-4 md:px-margin-edge mb-stack-lg">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-panel p-6 md:p-stack-lg rounded-xl relative overflow-hidden"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter items-center relative z-10">
            <div>
              <span className="font-label-caps text-label-caps text-[#F56A6A] dark:text-primary-container tracking-widest block mb-4 flex items-center gap-2">
                <span className="w-8 h-[1px] bg-[#F56A6A] dark:bg-primary-container"></span>
                ERGEBNISSE
              </span>
              <h2 className="font-headline text-headline-lg text-zinc-900 dark:text-on-background mb-6">Vorher & Nachher.</h2>
              <p className="font-body text-body-md text-zinc-600 dark:text-on-surface-variant mb-8">
                Ziehen Sie den Regler und sehen Sie den Unterschied unserer Arbeit. Wir dokumentieren jeden Schritt – vom Ausgangszustand bis zum Showroom-Finish.
              </p>
            </div>
            <BeforeAfterSlider pairs={beforeAfterPairs} />
          </div>
        </motion.div>
      </section>

      {/* Bring & Abholservice */}
      <section className="max-w-container mx-auto px-4 md:px-margin-edge mb-stack-lg">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-panel p-6 md:p-stack-lg rounded-xl relative overflow-hidden"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter items-center relative z-10">
            <div>
              <span className="font-label-caps text-label-caps text-[#F56A6A] dark:text-primary-container tracking-widest block mb-4 flex items-center gap-2">
                <Truck className="w-4 h-4" />
                KOMFORT
              </span>
              <h2 className="font-headline text-headline-lg text-zinc-900 dark:text-on-background mb-6">Bring & Abholservice.</h2>
              <p className="font-body text-body-md text-zinc-600 dark:text-on-surface-variant mb-8">
                Ihre Zeit ist kostbar. Wir bieten einen diskreten und vollversicherten Abhol- und Zustellservice für Ihr Fahrzeug.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-4 border-b border-black/5 dark:border-white/10 pb-4">
                  <Shield className="text-[#F56A6A] dark:text-primary-container" />
                  <span className="font-body text-body-md">Vollversicherter Transport</span>
                </li>
                <li className="flex items-center gap-4 border-b border-black/5 dark:border-white/10 pb-4">
                  <Clock className="text-[#F56A6A] dark:text-primary-container" />
                  <span className="font-body text-body-md">Flexible Terminplanung</span>
                </li>
                <li className="flex items-center gap-4">
                  <MapPin className="text-[#F56A6A] dark:text-primary-container" />
                  <span className="font-body text-body-md">Abholung Zuhause oder im Büro</span>
                </li>
              </ul>
              <div className="mt-8">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-black px-4 md:px-6 py-2 md:py-3 font-label-caps text-label-caps hover:bg-[#F56A6A] dark:hover:bg-primary-container hover:text-white dark:hover:text-white transition-colors"
                >
                  ABHOLUNG ANFRAGEN
                  <ArrowRight className="hidden md:block w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="h-[300px] md:h-[400px] rounded-lg overflow-hidden border border-black/5 dark:border-white/10">
              <img
                src="https://images.unsplash.com/photo-1671719367451-7bf05ae9549c?auto=format&fit=crop&w=800&q=80"
                alt="Bring & Abholservice"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Service Categories */}
      <section className="max-w-container mx-auto px-4 md:px-margin-edge mb-stack-lg">
        <div className="mb-stack-md text-center">
          <h2 className="font-headline text-headline-lg mb-4 text-zinc-900 dark:text-white">Detailverliebt.</h2>
          <p className="font-body text-body-md text-zinc-600 dark:text-on-surface-variant max-w-2xl mx-auto">
            Umfassende Pflege, perfekt abgestimmt auf Ihr Fahrzeug.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {[
            { title: 'Exterieur-Korrektur', price: 'AB €350', desc: 'Mehrstufige Lackkorrektur zur Entfernung von Hologrammen, Kratzern und Oxidation.', image: 'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?auto=format&fit=crop&w=600&q=80' },
            { title: 'Interieur-Restauration', price: 'AB €200', desc: 'Tiefenreinigung und Konditionierung von Leder, Alcantara und Stoffen.', image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&q=80' },
            { title: 'Keramikbeschichtung', price: 'AB €800', desc: 'Langfristiger Schutz vor Umwelteinflüssen, UV-Strahlen und Mikrokratzern.', image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=600&q=80' },
          ].map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass-panel rounded-xl overflow-hidden group relative min-h-[380px] flex flex-col"
            >
              <div className="relative h-[180px] overflow-hidden">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#f5f5f5] dark:from-[#101417] to-transparent"></div>
              </div>
              <div className="relative z-10 p-6 flex flex-col flex-grow">
                <h3 className="font-headline text-headline-md text-zinc-900 dark:text-white mb-2">{item.title}</h3>
                <p className="font-body text-body-md text-zinc-600 dark:text-on-surface-variant mb-4 flex-grow">{item.desc}</p>
                <span className="font-label-caps text-label-caps text-[#F56A6A] dark:text-primary-container tracking-widest border border-[#F56A6A]/30 dark:border-primary-container/30 px-3 py-1 rounded-full w-fit">{item.price}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Kontakt CTA */}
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
            <h2 className="font-headline text-headline-lg text-zinc-900 dark:text-white mb-4">Ihr Fahrzeug verdient das Beste.</h2>
            <p className="font-body text-body-lg text-zinc-600 dark:text-on-surface-variant mb-8">Fragen Sie jetzt unverbindlich an – wir finden gemeinsam die passende Lösung.</p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-black font-label-caps text-label-caps px-6 md:px-10 py-4 md:py-5 rounded-full hover:bg-zinc-700 dark:hover:bg-gray-200 transition-colors tracking-widest uppercase"
            >
              Termin anfragen
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </section>

    </motion.main>
    </>
  )
}
