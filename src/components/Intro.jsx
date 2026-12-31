import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Terminal as TerminalIcon } from 'lucide-react'
import { avatar, journey, name, projects, themes } from '../data'
import { Card, Reveal, Section } from './ui'

const COMMITS = [
  { when: 'Class 11', msg: 'Vilo — currently in progress', projectId: 'vilo' },
  { when: 'Class 11', msg: 'Nivas — build completed', projectId: 'nivas' },
  { when: 'Class 10', msg: 'GutarGu — first chat app completed', projectId: 'gutargu' },
]

function DevConsole({ setTheme, onSelectProject }) {
  const [tab, setTab] = useState('log')
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([
    { type: 'sys', text: 'Type "help" for commands.' },
  ])
  const scrollRef = useRef(null)

  const runCommand = raw => {
    const cmd = raw.trim()
    if (!cmd) return
    const [head, arg] = cmd.toLowerCase().split(/\s+/)
    let out = []

    if (head === 'help') {
      out = [
        'whoami · projects · music · games · theme honey|sage|terracotta · clear',
      ]
    } else if (head === 'whoami') {
      out = [`${name} — student developer building apps and learning by doing.`]
    } else if (head === 'projects' || head === 'ls') {
      out = projects.map(p => `${p.name} — ${p.status} (${p.when})`)
    } else if (head === 'music') {
      document.getElementById('space')?.scrollIntoView({ behavior: 'smooth' })
      out = ['Scrolling to My Space...']
    } else if (head === 'games') {
      document.getElementById('beyond')?.scrollIntoView({ behavior: 'smooth' })
      out = ['Scrolling to Games...']
    } else if (head === 'theme') {
      const match = themes.find(t => t.id === arg)
      if (match) {
        setTheme(match.id)
        out = [`Theme switched to ${match.label}.`]
      } else {
        out = [`Usage: theme ${themes.map(t => t.id).join(' | ')}`]
      }
    } else if (head === 'clear') {
      setHistory([])
      setInput('')
      return
    } else {
      out = [`Unknown command: "${head}". Try "help".`]
    }

    setHistory(prev => [
      ...prev,
      { type: 'in', text: cmd },
      ...out.map(text => ({ type: 'out', text })),
    ])
    setInput('')
    requestAnimationFrame(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight
      }
    })
  }

  return (
    <Card className="overflow-hidden">
      <div className="flex items-center justify-between border-b border-line/60 px-5 py-3">
        <span className="font-mono text-xs text-mute">~/gagan</span>
        <div className="flex gap-1 rounded-full bg-bg/70 p-0.5 font-mono text-[11px]">
          {[
            ['log', 'Log'],
            ['sh', 'Terminal'],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`rounded-full px-3 py-1 transition-colors ${
                tab === id ? 'bg-amber text-bg font-medium' : 'text-mute hover:text-ink'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 font-mono text-xs">
        <AnimatePresence mode="wait">
          {tab === 'log' ? (
            <motion.ul
              key="log"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="divide-y divide-line/50"
            >
              {COMMITS.map(c => (
                <li key={c.projectId}>
                  <button
                    type="button"
                    onClick={() => {
                      const p = projects.find(x => x.id === c.projectId)
                      if (p) onSelectProject(p)
                    }}
                    className="flex w-full items-center justify-between gap-4 py-3 text-left transition-colors hover:text-amber"
                  >
                    <span className="text-ink/90">{c.msg}</span>
                    <span className="shrink-0 text-[11px] text-mute">{c.when}</span>
                  </button>
                </li>
              ))}
            </motion.ul>
          ) : (
            <motion.div
              key="sh"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="flex h-[190px] flex-col"
            >
              <div ref={scrollRef} className="flex-1 space-y-1.5 overflow-y-auto pr-1">
                {history.map((line, i) => (
                  <p
                    key={i}
                    className={
                      line.type === 'in'
                        ? 'text-ink'
                        : line.type === 'sys'
                          ? 'text-sky'
                          : 'text-mute'
                    }
                  >
                    {line.type === 'in' && <span className="mr-2 text-amber">$</span>}
                    {line.text}
                  </p>
                ))}
              </div>
              <form
                onSubmit={e => {
                  e.preventDefault()
                  runCommand(input)
                }}
                className="mt-3 flex items-center gap-2 rounded-xl border border-line/80 bg-bg/70 px-3 py-2 focus-within:border-amber"
              >
                <TerminalIcon className="h-3.5 w-3.5 text-amber" />
                <input
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder="type help..."
                  aria-label="Terminal command input"
                  className="w-full bg-transparent text-xs text-ink placeholder:text-mute/60 focus:outline-none"
                />
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Card>
  )
}

export function Hero() {
  return (
    <div id="top" className="mx-auto max-w-5xl px-5 pb-20 pt-16 md:pb-28 md:pt-24">
      <div className="grid items-center gap-12 md:grid-cols-[1.2fr_0.8fr] md:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Building ideas into <span className="text-amber">digital experiences</span>.
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-mute sm:text-lg">
            Hi, I&apos;m {name}. I build apps, explore tech, and enjoy turning simple
            concepts into working things — from GutarGu and Nivas to Vilo.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-full bg-amber px-6 py-3 text-sm font-medium text-bg transition-opacity hover:opacity-90"
            >
              View work
            </a>
            <a
              href="#space"
              className="rounded-full border border-line bg-surface px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-amber/60"
            >
              My space
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[320px] md:max-w-none"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-6 -z-10 rounded-full opacity-20 blur-3xl"
            style={{ background: 'radial-gradient(circle, #e5b06e, transparent 70%)' }}
          />
          <div className="overflow-hidden rounded-3xl border border-line/70 bg-[#ffd000] shadow-[0_24px_70px_-30px_rgba(0,0,0,0.75)]">
            <img
              src={avatar}
              alt={name}
              className="aspect-square w-full object-cover object-top"
            />
          </div>
          <p className="mt-3 text-center font-mono text-xs text-mute">
            {name} · Class 11
          </p>
        </motion.div>
      </div>
    </div>
  )
}

export const About = ({ setTheme, onSelectProject }) => (
  <Section id="about" title="About">
    <div className="grid gap-10 md:grid-cols-[1.1fr_1fr] md:items-start">
      <Reveal className="space-y-4 text-base leading-relaxed text-mute sm:text-lg">
        <p className="text-ink">
          It started in Class 10 when I built <span className="text-amber">GutarGu</span>,
          my first chatting application. That made me curious about how software actually
          works under the hood.
        </p>
        <p>
          In Class 11 I completed <span className="text-ink">Nivas</span> and started
          working on <span className="text-ink">Vilo</span>. Each project teaches me
          something new about making ideas real.
        </p>
      </Reveal>

      <Reveal delay={0.08}>
        <DevConsole setTheme={setTheme} onSelectProject={onSelectProject} />
      </Reveal>
    </div>
  </Section>
)

export function Journey() {
  return (
    <Section id="journey" title="Journey">
      <div className="relative space-y-12 pl-7">
        <div className="absolute bottom-2 left-1 top-2 w-px bg-amber/40" />

        {journey.map((j, i) => (
          <Reveal key={j.when} delay={i * 0.06} className="relative">
            <span className="absolute -left-[1.72rem] top-2 h-2.5 w-2.5 rounded-full bg-amber" />
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h3 className="text-2xl font-semibold text-ink sm:text-3xl">{j.when}</h3>
              <span className="text-sm text-sky">{j.title}</span>
            </div>
            <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-mute sm:text-base">
              {j.points.map(p => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </Reveal>
        ))}

        <Reveal delay={0.14} className="relative">
          <span className="absolute -left-[1.72rem] top-2 h-2.5 w-2.5 rounded-full border border-amber/60 bg-bg" />
          <p className="font-display text-xl text-mute">
            Next — still building<span className="text-amber animate-blink">_</span>
          </p>
        </Reveal>
      </div>
    </Section>
  )
}
