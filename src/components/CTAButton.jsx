import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function CTAButton({ to = '/contact', children, variant = 'primary', className = '' }) {
  const base = 'inline-flex items-center gap-2 font-label-caps text-label-caps tracking-widest uppercase transition-colors focus-visible:ring-2 focus-visible:ring-primary-container focus-visible:ring-offset-2 focus-visible:ring-offset-background'

  const variants = {
    primary: 'bg-zinc-900 dark:bg-white text-white dark:text-black px-6 md:px-10 py-4 md:py-5 hover:bg-zinc-700 dark:hover:bg-gray-200',
    secondary: 'border border-zinc-900 dark:border-white text-zinc-900 dark:text-white px-6 md:px-8 py-3 md:py-4 hover:bg-zinc-900 dark:hover:bg-white hover:text-white dark:hover:text-black',
    accent: 'bg-primary-container text-white px-6 md:px-8 py-3 md:py-4 hover:bg-zinc-900 dark:hover:bg-white hover:text-white dark:hover:text-black',
  }

  const chosen = variants[variant] || variants.primary

  return (
    <Link to={to} className={`${base} ${chosen} ${className}`}>
      {children}
      <ArrowRight className="w-4 h-4" />
    </Link>
  )
}
