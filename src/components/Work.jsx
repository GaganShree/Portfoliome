import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, X } from 'lucide-react'
import { links, minecraftImage, projects, valorantImage } from '../data'
import { ProjectPreview } from './Previews'
import { Card, Ext, Reveal, Section, Social } from './ui'

function StatusBadge({ status }) {
  if (!status) return null
  const isDone = status.toLowerCase() === 'completed'
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
        isDone ? 'bg-sky/15 text-sky' : 'bg-amber/15 text-amber'
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${isDone ? 'bg-sky' : 'bg-amber'}`} />
      {status}
    </span>
  )
}

export function Projects({ onSelectProject }) {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.06} className={p.first ? 'md:col-span-2' : ''}>
            <Card className="h-full overflow-hidden">
              <article
                className={`grid h-full ${p.first ? 'md:grid-cols-[1.15fr_1fr]' : 'grid-rows-[auto_1fr]'}`}
              >
                <div className={p.first ? 'border-b border-line/60 md:border-b-0 md:border-r' : 'border-b border-line/60'}>
                  <ProjectPreview project={p} />
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs text-mute">{p.when}</span>
                      <StatusBadge status={p.status} />
                    </div>
                    <h3 className="mt-3 text-2xl font-semibold text-ink">{p.name}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-mute sm:text-base">
                      {p.story}
                    </p>
                    {p.tech.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {p.tech.map(t => (
                          <span
                            key={t}
                            className="rounded-full bg-panel px-2.5 py-0.5 font-mono text-xs text-mute"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-line/50 pt-4">
                    <div className="flex gap-4">
                      <Ext href={p.github}>GitHub</Ext>
                      <Ext href={p.demo}>Live</Ext>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectProject(p)}
                      className="inline-flex items-center gap-1 text-sm font-medium text-ink transition-colors hover:text-amber"
                    >
                      <span>Details</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const onKey = e => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} details`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            onClick={e => e.stopPropagation()}
            className="max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-line bg-surface shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 p-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-xs text-mute">{project.when}</span>
                  <StatusBadge status={project.status} />
                </div>
                <h3 className="mt-2 text-3xl font-semibold text-ink">{project.name}</h3>
                <p className="mt-1 text-sm text-mute">{project.category}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="grid h-9 w-9 place-items-center rounded-full bg-panel text-mute hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="border-y border-line/60">
              <div className="h-[260px]">
                <ProjectPreview project={project} />
              </div>
            </div>

            <div className="space-y-5 p-6">
              <p className="text-base leading-relaxed text-ink/90">{project.story}</p>
              {project.tech.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {project.tech.map(t => (
                    <span
                      key={t}
                      className="rounded-full bg-panel px-3 py-1 font-mono text-xs text-mute"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
              {(project.github || project.demo) && (
                <div className="flex flex-wrap gap-5 pt-2">
                  <Ext href={project.github}>GitHub</Ext>
                  <Ext href={project.demo}>Live demo</Ext>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export const Beyond = () => (
  <Section id="beyond" title="Games">
    <div className="grid gap-6 md:grid-cols-2">
      <Reveal>
        <Card className="flex h-full flex-col p-6">
          <h3 className="text-2xl font-semibold text-ink">Minecraft</h3>
          <p className="mt-1.5 text-sm text-mute">
            Creativity, exploration, and building one block at a time.
          </p>
          <div className="mt-5 aspect-square overflow-hidden rounded-2xl bg-[#d80000]">
            <img
              src={minecraftImage}
              alt="Gagan Shree Minecraft avatar"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </Card>
      </Reveal>

      <Reveal delay={0.08}>
        <Card className="flex h-full flex-col p-6">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-2xl font-semibold text-ink">Valorant</h3>
            <span className="rounded-full bg-sky/15 px-3 py-1 text-xs font-medium text-sky">
              Sage Main
            </span>
          </div>
          <p className="mt-1.5 text-sm text-mute">
            Competitive gaming, teamwork, and quick reactions.
          </p>
          <div className="mt-5 aspect-square overflow-hidden rounded-2xl bg-[#0f172a]">
            <img
              src={valorantImage}
              alt="Valorant Sage"
              loading="lazy"
              className="h-full w-full object-cover object-top"
            />
          </div>
        </Card>
      </Reveal>
    </div>
  </Section>
)

export function Contact() {
  const [copied, setCopied] = useState(false)
  const rawEmail = links.Email ? links.Email.replace(/^mailto:/i, '') : ''
  const hasAnyLink = Object.values(links).some(Boolean)

  const copyEmail = async () => {
    if (!rawEmail) return
    try {
      await navigator.clipboard.writeText(rawEmail)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* ignore */
    }
  }

  return (
    <Section id="contact" title="Say hello">
      <Reveal>
        <Card className="p-8 sm:p-10">
          <p className="max-w-lg text-2xl font-medium leading-snug text-ink sm:text-3xl">
            Have an idea, a project, or just want to chat about apps or games?
          </p>

          {(hasAnyLink || rawEmail) && (
            <div className="mt-7 flex flex-wrap items-center gap-4">
              {rawEmail && (
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 rounded-full bg-amber px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  <span>{copied ? 'Copied!' : rawEmail}</span>
                </button>
              )}
              <Social />
            </div>
          )}
        </Card>
      </Reveal>
    </Section>
  )
}
