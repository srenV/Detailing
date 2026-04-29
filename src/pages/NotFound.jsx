import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Home } from 'lucide-react'
import SEO from '../components/SEO'

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <>
      <SEO
        title="Seite nicht gefunden"
        description="Die angeforderte Seite konnte nicht gefunden werden."
      />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex-grow pt-32 pb-stack-lg flex flex-col items-center justify-center px-4 md:px-margin-edge"
      >
        <div className="text-center max-w-2xl">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <span className="text-[120px] md:text-[180px] font-headline font-black text-zinc-200 dark:text-white/10 leading-none">
              404
            </span>
          </motion.div>

          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="font-headline text-headline-xl text-zinc-900 dark:text-white mb-4"
          >
            Seite nicht gefunden
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="font-body text-body-lg text-zinc-600 dark:text-on-surface-variant mb-10"
          >
            Die Seite, die Sie suchen, existiert nicht oder wurde verschoben.
          </motion.p>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-black font-label-caps text-label-caps px-6 py-4 hover:bg-zinc-700 dark:hover:bg-gray-200 transition-colors tracking-widest uppercase focus-visible:ring-2 focus-visible:ring-primary-container focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Home className="w-4 h-4" />
              Zur Startseite
            </Link>
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center justify-center gap-2 border border-zinc-300 dark:border-white/20 text-zinc-900 dark:text-white font-label-caps text-label-caps px-6 py-4 hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors tracking-widest uppercase focus-visible:ring-2 focus-visible:ring-primary-container focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <ArrowLeft className="w-4 h-4" />
              Zurück
            </button>
          </motion.div>
        </div>
      </motion.main>
    </>
  )
}
