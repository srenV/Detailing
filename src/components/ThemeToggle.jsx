import { useState, useRef, useEffect } from 'react'
import { Sun, Moon, Monitor } from 'lucide-react'
import { useTheme } from './ThemeProvider'

const options = [
  { value: 'light', label: 'Hell', Icon: Sun },
  { value: 'dark', label: 'Dunkel', Icon: Moon },
  { value: 'system', label: 'System', Icon: Monitor },
]

export default function ThemeToggle() {
  const { mode, setMode } = useTheme()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const active = options.find((o) => o.value === mode) || options[2]
  const ActiveIcon = active.Icon

  return (
    <div className="relative" ref={ref}>
      {/* Desktop: Dropdown */}
      <div className="hidden md:block">
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex items-center gap-1.5 px-2 py-1.5 rounded-md text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors"
          aria-label="Theme"
        >
          <ActiveIcon className="w-4 h-4" />
          <span className="text-xs font-label-caps">{active.label}</span>
        </button>
        {open && (
          <div className="absolute right-0 mt-2 w-36 rounded-lg border border-black/10 dark:border-white/10 bg-white dark:bg-surface-container shadow-lg z-[200] overflow-hidden">
            {options.map(({ value, label, Icon }) => (
              <button
                key={value}
                onClick={() => {
                  setMode(value)
                  setOpen(false)
                }}
                className={`w-full flex items-center gap-2 px-3 py-2 text-sm transition-colors ${
                  mode === value
                    ? 'bg-black/5 dark:bg-white/10 text-zinc-900 dark:text-white'
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Mobile: Segmented Control */}
      <div className="md:hidden">
        <p className="text-xs font-label-caps text-zinc-400 dark:text-zinc-500 mb-2 tracking-widest">FARBSCHEMA</p>
        <div className="flex rounded-lg border border-black/10 dark:border-white/10 overflow-hidden">
          {options.map(({ value, label, Icon }) => (
            <button
              key={value}
              onClick={() => setMode(value)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm transition-colors ${
                mode === value
                  ? 'bg-zinc-900 dark:bg-white text-white dark:text-black'
                  : 'bg-white dark:bg-surface-container text-zinc-600 dark:text-zinc-400'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-xs font-label-caps">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
