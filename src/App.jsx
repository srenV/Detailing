import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { ThemeProvider } from './components/ThemeProvider'
import EntryAnimation from './components/EntryAnimation'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import PageTransition from './components/PageTransition'
import ErrorBoundary from './components/ErrorBoundary'
import LoadingSpinner from './components/LoadingSpinner'

const Home = lazy(() => import('./pages/Home'))
const Pricing = lazy(() => import('./pages/Pricing'))
const Detailing = lazy(() => import('./pages/Detailing'))
const Galerie = lazy(() => import('./pages/Galerie'))

const Contact = lazy(() => import('./pages/Contact'))

// Demo-Projekt: Impressum und Datenschutz des tatsächlichen Betreibers (alte Pfade leiten weiter)
const External = ({ to }) => {
  window.location.replace(to)
  return null
}
const NotFound = lazy(() => import('./pages/NotFound'))

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <div className="flex-grow flex flex-col">
      <AnimatePresence mode="wait">
        <PageTransition key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/preise" element={<Pricing />} />
          <Route path="/detailing" element={<Detailing />} />
          <Route path="/galerie" element={<Galerie />} />

          <Route path="/contact" element={<Contact />} />
          <Route path="/impressum" element={<External to="https://srenv.vercel.app/impressum" />} />
          <Route path="/datenschutz" element={<External to="https://srenv.vercel.app/legal" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </PageTransition>
    </AnimatePresence>
    </div>
  )
}

function RouterAwareErrorBoundary({ children }) {
  const { pathname } = useLocation()
  return <ErrorBoundary key={pathname}>{children}</ErrorBoundary>
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <RouterAwareErrorBoundary>
          <ScrollToTop />
          <EntryAnimation />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[150] bg-zinc-900 text-white px-4 py-2 font-label-caps text-label-caps focus-visible:ring-2 focus-visible:ring-primary-container focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Zum Inhalt springen
          </a>
          <div className="min-h-screen flex flex-col bg-[#f5f5f5] dark:bg-[#101417] text-zinc-900 dark:text-on-background transition-colors duration-300 overflow-x-hidden">
            <Navbar />
            <div id="main-content" className="flex-grow flex flex-col">
              <Suspense fallback={<LoadingSpinner />}>
                <AnimatedRoutes />
              </Suspense>
            </div>
            <Footer />
          </div>
        </RouterAwareErrorBoundary>
      </BrowserRouter>
    </ThemeProvider>
  )
}
