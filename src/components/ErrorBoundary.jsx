import { Component } from 'react'
import { Link } from 'react-router-dom'
import { Home, RefreshCcw } from 'lucide-react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo)
  }

  handleReset = () => {
    window.location.reload()
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-[#f5f5f5] dark:bg-[#101417] text-zinc-900 dark:text-white">
          <div className="text-center max-w-lg">
            <h1 className="font-headline text-headline-xl mb-4">
              Etwas ist schiefgegangen
            </h1>
            <p className="font-body text-body-lg text-zinc-600 dark:text-on-surface-variant mb-8">
              Es ist ein unerwarteter Fehler aufgetreten. Bitte versuchen Sie es erneut oder kehren Sie zur Startseite zurück.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={this.handleReset}
                className="inline-flex items-center justify-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-black font-label-caps text-label-caps px-6 py-4 rounded-full hover:bg-zinc-700 dark:hover:bg-gray-200 transition-colors tracking-widest uppercase"
              >
                <RefreshCcw className="w-4 h-4" />
                Neu laden
              </button>
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 border border-zinc-300 dark:border-white/20 text-zinc-900 dark:text-white font-label-caps text-label-caps px-6 py-4 rounded-full hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors tracking-widest uppercase"
              >
                <Home className="w-4 h-4" />
                Startseite
              </Link>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
