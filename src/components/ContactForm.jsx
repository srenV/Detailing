import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, CheckCircle, AlertCircle, Loader2, ChevronDown } from 'lucide-react'

import { serviceOptions } from '../data/services'

const services = serviceOptions

export default function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
    consent: false,
  })
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('')
  const [consentError, setConsentError] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
    if (name === 'consent' && checked) setConsentError(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMsg('')

    if (!form.consent) {
      setConsentError(true)
      setStatus('idle')
      return
    }

    setStatus('loading')

    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY
    if (!accessKey) {
      setStatus('error')
      setErrorMsg('Kontaktformular nicht konfiguriert.')
      return
    }

    const data = {
      access_key: accessKey,
      subject: `Neue Anfrage – ${form.service || 'Allgemein'}`,
      from_name: form.name,
      name: form.name,
      email: form.email,
      phone: form.phone,
      service: form.service,
      message: form.message,
      consent: 'true',
    }

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      })
      const result = await res.json()
      if (result.success) {
        setStatus('success')
        setForm({ name: '', email: '', phone: '', service: '', message: '', consent: false })
        setConsentError(false)
      } else {
        setStatus('error')
        setErrorMsg(result.message || 'Ein Fehler ist aufgetreten.')
      }
    } catch (err) {
      setStatus('error')
      setErrorMsg('Netzwerkfehler. Bitte versuchen Sie es später erneut.')
    }
  }

  const inputClasses =
    'w-full bg-transparent border-b border-zinc-300 dark:border-outline-variant py-4 text-zinc-900 dark:text-on-background font-body text-body-md focus:outline-none focus:border-primary-container transition-colors placeholder:text-zinc-400 dark:placeholder:text-on-surface-variant/40'

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      <div>
        <label htmlFor="name" className="sr-only">Name *</label>
        <input
          id="name"
          name="name"
          type="text"
          required
          placeholder="Name *"
          value={form.name}
          onChange={handleChange}
          className={inputClasses}
        />
      </div>
      <div>
        <label htmlFor="email" className="sr-only">E-Mail *</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="E-Mail *"
          value={form.email}
          onChange={handleChange}
          className={inputClasses}
        />
      </div>
      <div>
        <label htmlFor="phone" className="sr-only">Telefon (optional)</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          placeholder="Telefon (optional)"
          value={form.phone}
          onChange={handleChange}
          className={inputClasses}
        />
      </div>
      <div className="relative">
        <label htmlFor="service" className="sr-only">Dienstleistung wählen *</label>
        <select
          id="service"
          name="service"
          required
          value={form.service}
          onChange={handleChange}
          className={`${inputClasses} cursor-pointer appearance-none pr-8`}
        >
          <option value="" disabled>Dienstleistung wählen *</option>
          {services.map((s) => (
            <option key={s} value={s} className="bg-white dark:bg-surface-container text-zinc-900 dark:text-on-background">
              {s}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none text-zinc-400 dark:text-on-surface-variant/60" />
      </div>
      <div>
        <label htmlFor="message" className="sr-only">Ihre Nachricht *</label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          placeholder="Ihre Nachricht *"
          value={form.message}
          onChange={handleChange}
          className={inputClasses}
        />
      </div>

      {/* Consent Checkbox */}
      <div className="flex flex-col gap-2">
        <label className="flex items-start gap-3 cursor-pointer group">
          <div className="relative flex-shrink-0 mt-0.5">
            <input
              type="checkbox"
              name="consent"
              checked={form.consent}
              onChange={handleChange}
              className="peer sr-only"
            />
            <div
              className={`w-5 h-5 rounded border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-primary-container peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-white dark:peer-focus-visible:ring-offset-background ${
                form.consent
                  ? 'bg-[#F56A6A] border-[#F56A6A]'
                  : 'bg-transparent border-zinc-300 dark:border-outline-variant group-hover:border-[#F56A6A]'
              }`}
            >
              {form.consent && (
                <svg
                  className="w-3.5 h-3.5 text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
          </div>
          <span className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
            Ich habe die{' '}
            <Link
              to="/datenschutz"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F56A6A] hover:underline"
              onClick={(e) => e.stopPropagation()}
            >
              Datenschutzerklärung
            </Link>
            {' '}gelesen und stimme der Verarbeitung meiner personenbezogenen Daten gemäß DSGVO zu. *
          </span>
        </label>
        <AnimatePresence>
          {consentError && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="text-sm text-red-600 dark:text-red-400 ml-8"
            >
              Bitte akzeptieren Sie die Datenschutzerklärung, um fortzufahren.
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence mode="wait">
        {status === 'success' && (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            role="alert"
            aria-live="polite"
            className="flex items-center gap-3 text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-4 py-3 rounded-lg"
          >
            <CheckCircle className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm font-medium">Nachricht erfolgreich gesendet! Wir melden uns bald.</span>
          </motion.div>
        )}
        {status === 'error' && (
          <motion.div
            key="error"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            role="alert"
            aria-live="polite"
            className="flex items-center gap-3 text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-4 py-3 rounded-lg"
          >
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm font-medium">{errorMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="submit"
        disabled={status === 'loading'}
        className="mt-2 bg-zinc-900 dark:bg-white text-white dark:text-black font-label-caps text-label-caps px-4 md:px-8 py-3 md:py-5 hover:bg-zinc-700 dark:hover:bg-gray-200 transition-colors w-full tracking-widest uppercase flex items-center justify-center gap-2 disabled:opacity-60 focus-visible:ring-2 focus-visible:ring-primary-container focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        {status === 'loading' ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Wird gesendet...
          </>
        ) : (
          <>
            <Send className="hidden md:block w-4 h-4" />
            Nachricht senden
          </>
        )}
      </button>
    </form>
  )
}
