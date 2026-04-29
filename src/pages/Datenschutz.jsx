import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'

const Section = ({ title, children }) => (
  <section className="mb-10">
    <h2 className="font-headline text-headline-md text-zinc-900 dark:text-white mb-4">
      {title}
    </h2>
    <div className="space-y-3 text-zinc-700 dark:text-on-surface-variant font-body text-body-md">
      {children}
    </div>
  </section>
)

export default function Datenschutz() {
  return (
    <>
      <SEO
        title="Datenschutzerklärung"
        description="Datenschutzerklärung gemäß DSGVO. Informationen zur Datenverarbeitung auf dieser Website."
      />
      <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="flex-grow pt-32 pb-stack-lg px-4 md:px-margin-edge"
    >
      <div className="max-w-3xl mx-auto">
        <h1 className="font-headline text-headline-xl text-zinc-900 dark:text-white mb-stack-md">
          Datenschutzerklärung
        </h1>

        <div className="text-zinc-600 dark:text-on-surface-variant font-body text-body-md mb-10">
          <p>
            Wir freuen uns über Ihr Interesse an unserer Website. Der Schutz Ihrer persönlichen Daten ist uns ein wichtiges Anliegen.
            Nachfolgend informieren wir Sie gemäß Art. 13 DSGVO umfassend über den Umgang mit Ihren Daten.
          </p>
        </div>

        <Section title="1. Name und Anschrift des Verantwortlichen">
          <p>
            <strong>[Bitte Firmenname eintragen]</strong><br />
            [Straße und Hausnummer]<br />
            [PLZ Ort]<br />
            Deutschland
          </p>
          <p>
            <strong>Vertreten durch:</strong> [Name, Position]
          </p>
          <p>
            Telefon: [Telefonnummer]<br />
            E-Mail: [E-Mail-Adresse]
          </p>
        </Section>

        <Section title="2. Datenschutzbeauftragter">
          <p>
            Wir haben aktuell keinen gesetzlich vorgeschriebenen Datenschutzbeauftragten bestellt.
            Bei Fragen zum Datenschutz wenden Sie sich bitte direkt an den Verantwortlichen unter den oben genannten Kontaktdaten.
          </p>
        </Section>

        <Section title="3. Allgemeines zur Datenverarbeitung">
          <p>
            Wir erheben und verarbeiten personenbezogene Daten unserer Nutzer nur, soweit dies zur Bereitstellung einer funktionsfähigen Website sowie unserer Inhalte und Leistungen erforderlich ist.
            Die Verarbeitung personenbezogener Daten erfolgt regelmäßig nur nach Einwilligung des Nutzers oder soweit eine Rechtsvorschrift dies erlaubt.
          </p>
          <p>
            <strong>Rechtsgrundlagen:</strong>
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Art. 6 Abs. 1 lit. a DSGVO (Einwilligung)</li>
            <li>Art. 6 Abs. 1 lit. b DSGVO (Vertragserfüllung)</li>
            <li>Art. 6 Abs. 1 lit. f DSGVO (Berechtigtes Interesse)</li>
          </ul>
        </Section>

        <Section title="4. Daten beim Besuch der Website">
          <p>
            Beim Aufrufen unserer Website werden durch den Hosting-Provider automatisch Informationen in sogenannten Server-Log-Dateien gespeichert:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>IP-Adresse des anfragenden Rechners</li>
            <li>Datum und Uhrzeit des Zugriffs</li>
            <li>Name und URL der abgerufenen Datei</li>
            <li>Website, von der aus der Zugriff erfolgt (Referrer-URL)</li>
            <li>Verwendeter Browser und ggf. Betriebssystem</li>
          </ul>
          <p>
            Diese Daten werden ausschließlich zur Gewährleistung eines störungsfreien Betriebs der Website und zur Verbesserung unseres Angebots verarbeitet (Art. 6 Abs. 1 lit. f DSGVO). Eine Zusammenführung mit anderen Datenquellen findet nicht statt.
          </p>
        </Section>

        <Section title="5. Kontaktformular und E-Mail-Kontakt">
          <p>
            Unser Kontaktformular übermittelt Ihre Angaben über den Dienst <strong>Web3Forms</strong> (Anbieter: Web3Forms, weltweit verteilte Server-Infrastruktur).
          </p>
          <p>
            <strong>Erfragte Daten:</strong> Name, E-Mail-Adresse, Telefonnummer (optional), gewünschte Dienstleistung, Nachrichtentext.
          </p>
          <p>
            <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. a DSGVO (Ihre Einwilligung über die Consent-Checkbox).
          </p>
          <p>
            <strong>Speicherdauer:</strong> Die über das Kontaktformular übermittelten Daten werden bei uns nur so lange gespeichert, wie es für die Bearbeitung Ihrer Anfrage erforderlich ist, maximal jedoch 12 Monate.
          </p>
          <p>
            <strong>Empfänger:</strong> Web3Forms verarbeitet die Daten ausschließlich zum Zweck der E-Mail-Zustellung an uns. Eine Weitergabe an Dritte erfolgt nicht.
          </p>
        </Section>

        <Section title="6. Google Fonts">
          <p>
            Auf unserer Website nutzen wir Google Fonts (Anbieter: Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland).
          </p>
          <p>
            Beim Aufrufen unserer Website lädt Ihr Browser die benötigten Schriftarten in Ihren Browsercache, um Texte korrekt anzuzeigen. Hierfür stellt Ihr Browser eine Verbindung zu den Servern von Google her.
          </p>
          <p>
            Dabei können folgende Daten an Google übertragen werden:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>IP-Adresse</li>
            <li>Browsertyp und -version</li>
            <li>Referrer-URL</li>
          </ul>
          <p>
            <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einheitlicher Darstellung).
            <strong>Drittlandtransfer:</strong> Daten können in die USA übertragen werden. Google ist unter dem EU-US Data Privacy Framework zertifiziert.
          </p>
          <p>
            Weitere Informationen:{' '}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F56A6A] hover:underline"
            >
              Google Datenschutzerklärung
            </a>
          </p>
        </Section>

        <Section title="7. Cookies und Tracking">
          <p>
            Unsere Website verwendet derzeit keine Cookies zu Tracking- oder Analysezwecken.
            Es werden keine Dienste wie Google Analytics, Facebook Pixel oder ähnliche Tracking-Tools eingesetzt.
          </p>
          <p>
            Technisch notwendige Cookies (z. B. für die Speicherung des Theme-Preferences) werden lokal im Browser gespeichert und nicht an Server übermittelt.
          </p>
        </Section>

        <Section title="8. Ihre Rechte">
          <p>Sie haben folgende Rechte hinsichtlich Ihrer bei uns gespeicherten personenbezogenen Daten:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Recht auf Auskunft (Art. 15 DSGVO):</strong> Sie können jederzeit Auskunft über die von uns verarbeiteten Daten verlangen.</li>
            <li><strong>Recht auf Berichtigung (Art. 16 DSGVO):</strong> Sie können die Korrektur unrichtiger Daten verlangen.</li>
            <li><strong>Recht auf Löschung (Art. 17 DSGVO):</strong> Sie können die Löschung Ihrer Daten verlangen, sofern keine gesetzlichen Aufbewahrungspflichten entgegenstehen.</li>
            <li><strong>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO):</strong> Sie können die Einschränkung der Verarbeitung verlangen.</li>
            <li><strong>Recht auf Datenübertragbarkeit (Art. 20 DSGVO):</strong> Sie können die Übermittlung Ihrer Daten in einem maschinenlesbaren Format verlangen.</li>
            <li><strong>Widerspruchsrecht (Art. 21 DSGVO):</strong> Sie können der Verarbeitung Ihrer Daten widersprechen.</li>
          </ul>
          <p>
            Zur Ausübung Ihrer Rechte kontaktieren Sie uns bitte unter:{' '}
            <a href="mailto:[E-Mail-Adresse]" className="text-[#F56A6A] hover:underline">
              [E-Mail-Adresse]
            </a>
          </p>
        </Section>

        <Section title="9. Beschwerderecht bei Aufsichtsbehörde">
          <p>
            Unbeschadet eines anderweitigen verwaltungsrechtlichen oder gerichtlichen Rechtsbehelfs steht Ihnen das Recht zu, bei der zuständigen Aufsichtsbehörde Beschwerde einzulegen, wenn Sie der Ansicht sind, dass die Verarbeitung Ihrer personenbezogenen Daten gegen die DSGVO verstößt.
          </p>
          <p>
            <strong>Zuständige Aufsichtsbehörde:</strong><br />
            Die Aufsichtsbehörde des Bundeslandes, in dem unser Unternehmen seinen Sitz hat.
            Eine Liste der Datenschutzbeauftragten sowie deren Kontaktdaten finden Sie unter:{' '}
            <a
              href="https://www.bfdi.bund.de/DE/Infothek/Anschriften_Links/anschriften_links-node.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F56A6A] hover:underline"
            >
              bfdi.bund.de
            </a>
          </p>
        </Section>

        <Section title="10. Widerspruchsrecht">
          <p>
            Sofern Ihre personenbezogenen Daten auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse) verarbeitet werden, haben Sie das Recht, jederzeit Widerspruch gegen die Verarbeitung einzulegen.
            Wir verarbeiten Ihre Daten dann nicht mehr, es sei denn, wir können zwingende schutzwürdige Gründe nachweisen.
          </p>
        </Section>

        <Section title="11. Automatisierte Entscheidungsfindung">
          <p>
            Wir nutzen keine automatisierte Entscheidungsfindung oder Profiling im Sinne des Art. 22 DSGVO.
          </p>
        </Section>

        <Section title="12. Änderungen dieser Datenschutzerklärung">
          <p>
            Wir behalten uns vor, diese Datenschutzerklärung bei Bedarf anzupassen, um sie an geänderte Rechtslagen oder Änderungen unserer Dienste anzupassen. Die jeweils aktuelle Version ist auf dieser Seite verfügbar.
          </p>
          <p>
            <strong>Stand:</strong> [Datum eintragen]
          </p>
        </Section>

        <div className="mt-12 pt-8 border-t border-black/10 dark:border-white/10 text-center">
          <p className="text-zinc-500 dark:text-zinc-400 text-sm">
            Fragen zum Datenschutz?{' '}
            <Link to="/contact" className="text-[#F56A6A] hover:underline">
              Kontaktieren Sie uns
            </Link>
          </p>
        </div>
      </div>
    </motion.main>
    </>
  )
}
