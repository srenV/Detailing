import { motion } from 'framer-motion'
import SEO from '../components/SEO'

export default function Impressum() {
  return (
    <>
      <SEO
        title="Impressum"
        description="Impressum gemäß § 5 TMG."
      />
      <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="flex-grow pt-32 pb-stack-lg px-4 md:px-margin-edge"
    >
      <div className="max-w-3xl mx-auto">
        <h1 className="font-headline text-headline-xl text-zinc-900 dark:text-white mb-stack-md">Impressum</h1>

        <div className="space-y-stack-md text-zinc-700 dark:text-on-surface-variant">
          <section>
            <h2 className="font-headline text-headline-md text-zinc-900 dark:text-white mb-2">Angaben gemäß § 5 TMG</h2>
            <p className="font-body text-body-md">
              [Firmenname]<br />
              [Straße und Hausnummer]<br />
              [PLZ Ort]<br />
              Deutschland
            </p>
          </section>

          <section>
            <h2 className="font-headline text-headline-md text-zinc-900 dark:text-white mb-2">Vertreten durch</h2>
            <p className="font-body text-body-md">
              [Name des Geschäftsführers / Inhabers]
            </p>
          </section>

          <section>
            <h2 className="font-headline text-headline-md text-zinc-900 dark:text-white mb-2">Kontakt</h2>
            <p className="font-body text-body-md">
              Telefon: [Telefonnummer]<br />
              E-Mail: [E-Mail-Adresse]
            </p>
          </section>

          <section>
            <h2 className="font-headline text-headline-md text-zinc-900 dark:text-white mb-2">Umsatzsteuer-ID</h2>
            <p className="font-body text-body-md">
              Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
              [USt-IdNr. eintragen]
            </p>
          </section>

          <section>
            <h2 className="font-headline text-headline-md text-zinc-900 dark:text-white mb-2">Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h2>
            <p className="font-body text-body-md">
              [Name]<br />
              [Straße und Hausnummer]<br />
              [PLZ Ort]
            </p>
          </section>
        </div>
      </div>
    </motion.main>
    </>
  )
}
