import { Link } from 'react-router-dom'
import { Mail } from 'lucide-react'

function InstagramIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function FacebookIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

function LinkedinIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="w-full py-12 px-6 md:px-8 border-t border-black/5 dark:border-white/5 bg-white dark:bg-surface-container">
      <div className="max-w-container mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-on-background font-bold font-headline tracking-[0.2em] uppercase text-xl">
          Detailer
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          <a
            href="https://srenv.vercel.app/impressum"
            target="_blank"
            rel="noopener noreferrer"
            className="font-headline text-label-caps text-on-surface-variant hover:text-primary-container transition-colors"
          >
            Impressum
          </a>
          <a
            href="https://srenv.vercel.app/legal"
            target="_blank"
            rel="noopener noreferrer"
            className="font-headline text-label-caps text-on-surface-variant hover:text-primary-container transition-colors"
          >
            Datenschutz
          </a>
          <Link
            to="/contact"
            className="font-headline text-label-caps text-on-surface-variant hover:text-primary-container transition-colors"
          >
            Kontakt
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-on-surface-variant hover:text-primary-container transition-colors focus-visible:ring-2 focus-visible:ring-primary-container focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            aria-label="Instagram"
          >
            <InstagramIcon className="w-5 h-5" />
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-on-surface-variant hover:text-primary-container transition-colors focus-visible:ring-2 focus-visible:ring-primary-container focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            aria-label="Facebook"
          >
            <FacebookIcon className="w-5 h-5" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-on-surface-variant hover:text-primary-container transition-colors focus-visible:ring-2 focus-visible:ring-primary-container focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="w-5 h-5" />
          </a>
          <a
            href="mailto:hello@detailer.de"
            className="text-on-surface-variant hover:text-primary-container transition-colors focus-visible:ring-2 focus-visible:ring-primary-container focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            aria-label="Email"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>

        <div className="flex flex-col items-center gap-2">
          <div className="font-headline text-label-caps text-primary-container">
            © {new Date().getFullYear()} Detailer · Demo-Projekt
          </div>
          <a
            href="https://srenv.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="italic text-xs text-on-surface-variant hover:text-primary-container transition-colors focus-visible:ring-2 focus-visible:ring-primary-container focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            stv.
          </a>
        </div>
      </div>
    </footer>
  )
}
