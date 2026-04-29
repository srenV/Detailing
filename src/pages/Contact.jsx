import { motion } from 'framer-motion'
import { Mail, MapPin, Phone } from 'lucide-react'
import ContactForm from '../components/ContactForm'
import SEO from '../components/SEO'

export default function Contact() {
  return (
    <>
      <SEO
        title="Kontakt"
        description="Kontaktieren Sie Detailer. Wir beraten Sie gerne zu Fahrzeugaufbereitung, Keramikbeschichtung und mehr."
      />
      <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="flex-grow flex flex-col gap-stack-lg pb-stack-lg"
    >
      {/* Hero */}
      <section className="relative min-h-[80vh] md:min-h-[921px] flex flex-col justify-center items-center px-4 md:px-margin-edge">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#f5f5f5]/40 via-[60%] to-[#f5f5f5] dark:from-transparent dark:via-[#101417]/40 dark:via-[60%] dark:to-[#101417]"></div>
          <div className="absolute inset-0 opacity-10 dark:opacity-30 bg-[url('https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center grayscale"></div>
        </div>
        <div className="z-10 text-center max-w-4xl mx-auto mt-20 min-w-0 px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-headline text-headline-xl text-zinc-900 dark:text-on-background mb-6"
          >
            KONTAKT
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-body text-body-lg text-zinc-600 dark:text-on-surface-variant max-w-2xl mx-auto mb-4"
          >
            Senden Sie uns eine Nachricht und wir melden uns umgehend zurück.
          </motion.p>
        </div>
      </section>

      <section className="max-w-container mx-auto px-4 md:px-margin-edge w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter items-start">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="md:sticky md:top-32"
          >
            <h2 className="font-headline text-headline-xl text-zinc-900 dark:text-on-background mb-stack-sm uppercase">
              Kontakt
            </h2>
            <p className="font-body text-body-lg text-zinc-600 dark:text-on-surface-variant max-w-md mb-stack-md">
              Senden Sie uns eine Nachricht und wir melden uns umgehend zurück. Wählen Sie die passende Dienstleistung aus, damit wir Ihre Anfrage direkt zuordnen können.
            </p>
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary-container" />
                </div>
                <div>
                  <p className="font-label-caps text-label-caps text-on-surface-variant mb-1">E-MAIL</p>
                  <a href="mailto:hello@detailer.de" className="font-body text-body-md text-on-background hover:text-primary-container transition-colors">
                    hello@detailer.de
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 border border-black/10 dark:border-white/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary-container" />
                </div>
                <div>
                  <p className="font-label-caps text-label-caps text-on-surface-variant mb-1">TELEFON</p>
                  <p className="font-body text-body-md text-on-background">
                    {/* TODO: Echte Telefonnummer eintragen */}
                    +49 (0) ...
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 border border-black/10 dark:border-white/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary-container" />
                </div>
                <div>
                  <p className="font-label-caps text-label-caps text-on-surface-variant mb-1">ADRESSE</p>
                  <p className="font-body text-body-md text-on-background">
                    {/* TODO: Echte Adresse eintragen */}
                    ...
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white dark:bg-surface-container border border-black/5 dark:border-white/5 rounded-xl p-6 md:p-12 shadow-sm"
          >
            <ContactForm />
          </motion.div>
        </div>
      </section>
    </motion.main>
    </>
  )
}
