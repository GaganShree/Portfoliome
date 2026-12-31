import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { avatar, name, nav, themes } from '../data'

export function Nav({ theme, setTheme }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 150, damping: 28, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const cycleTheme = () => {
    const idx = themes.findIndex(t => t.id === theme)
    setTheme(themes[(idx + 1) % themes.length].id)
  }

  const currentTheme = themes.find(t => t.id === theme) || themes[0]

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-line/70 bg-bg/90 backdrop-blur-md'
          : 'border-b border-transparent bg-bg/60 backdrop-blur-sm'
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3.5">
        <a href="#top" className="flex items-center gap-2.5 font-display text-base font-semibold text-ink">
          <img
            src={avatar}
            alt={name}
            className="h-7 w-7 rounded-full border border-amber/40 object-cover object-top"
          />
          <span>{name}</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {nav.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className="text-sm text-mute transition-colors hover:text-ink"
            >
              {label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={cycleTheme}
            title={`Warm theme: ${currentTheme.label}`}
            aria-label={`Switch theme (current: ${currentTheme.label})`}
            className="grid h-8 w-8 place-items-center rounded-full border border-line/80 bg-surface transition-colors hover:border-amber/60"
          >
            <span
              className="h-3 w-3 rounded-full transition-colors"
              style={{ backgroundColor: currentTheme.swatch }}
            />
          </button>

          <button
            type="button"
            onClick={() => setOpen(o => !o)}
            aria-expanded={open}
            aria-label="Toggle menu"
            className="grid h-8 w-8 place-items-center rounded-full border border-line/80 bg-surface text-ink md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-line/60 bg-bg/95 md:hidden"
          >
            <div className="flex flex-col px-5 py-3">
              {nav.map(([id, label]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className="py-2.5 text-sm text-mute transition-colors hover:text-ink"
                >
                  {label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div style={{ scaleX }} className="h-px origin-left bg-amber/70" />
    </header>
  )
}
