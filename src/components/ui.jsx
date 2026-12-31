import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { links } from '../data'

export const Reveal = ({ children, delay = 0, className = '' }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
)

export const Section = ({ id, title, subtitle, children, className = '' }) => (
  <section id={id} className={`mx-auto max-w-5xl px-5 py-20 md:py-28 ${className}`}>
    <Reveal className="mb-10 max-w-xl">
      <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-base leading-relaxed text-mute">{subtitle}</p>}
    </Reveal>
    {children}
  </section>
)

export const Card = ({ children, className = '' }) => (
  <div
    className={`rounded-3xl border border-line/70 bg-surface/90 transition-colors duration-300 hover:border-line ${className}`}
  >
    {children}
  </div>
)

export const Ext = ({ href, children, className = '' }) =>
  href ? (
    <a
      href={href}
      target={href.startsWith('mailto:') ? undefined : '_blank'}
      rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}
      className={`inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-amber hover:decoration-amber ${className}`}
    >
      <span>{children}</span>
      <ArrowUpRight className="h-3.5 w-3.5" />
    </a>
  ) : null

export const Social = ({ compact = false }) => {
  const activeLinks = Object.entries(links).filter(([, v]) => Boolean(v))
  if (!activeLinks.length) return null

  return (
    <ul className={`flex flex-wrap ${compact ? 'gap-x-6 gap-y-2' : 'gap-3'}`}>
      {activeLinks.map(([k, v]) =>
        compact ? (
          <li key={k}>
            <Ext href={v}>{k}</Ext>
          </li>
        ) : (
          <li key={k}>
            <a
              href={v}
              target={v.startsWith('mailto:') ? undefined : '_blank'}
              rel={v.startsWith('mailto:') ? undefined : 'noreferrer'}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-amber hover:bg-amber hover:text-bg"
            >
              <span>{k}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </li>
        )
      )}
    </ul>
  )
}
