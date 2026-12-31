import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { Atmosphere } from './components/Atmosphere'
import { Nav } from './components/Chrome'
import { About, Hero, Journey } from './components/Intro'
import { MySpace } from './components/MySpace'
import { Preloader } from './components/Preloader'
import { Beyond, Contact, ProjectModal, Projects } from './components/Work'
import { Social } from './components/ui'
import { name, nav } from './data'

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio-theme')
      return saved === 'sage' || saved === 'terracotta' ? saved : 'honey'
    } catch {
      return 'honey'
    }
  })
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('portfolio-theme', theme)
    } catch {
      /* ignore */
    }
  }, [theme])

  return (
    <MotionConfig reducedMotion="user">
      <Preloader />
      <Atmosphere />
      <Nav theme={theme} setTheme={setTheme} />

      <main>
        <Hero />
        <About setTheme={setTheme} onSelectProject={setSelectedProject} />
        <Journey />
        <Projects onSelectProject={setSelectedProject} />
        <MySpace />
        <Beyond />
        <Contact />
      </main>

      <footer className="border-t border-line/60 px-5 py-10 text-sm text-mute">
        <div className="mx-auto flex max-w-5xl flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="space-y-3">
            <p className="font-display text-lg font-semibold text-ink">{name}</p>
            <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-1">
              {nav.map(([id, l]) => (
                <a key={id} href={`#${id}`} className="hover:text-ink">
                  {l}
                </a>
              ))}
            </nav>
            <Social compact />
            <p className="text-xs text-mute/80">© {new Date().getFullYear()} {name}.</p>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex w-fit items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-xs text-ink transition-colors hover:border-amber/60"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Top
          </button>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </MotionConfig>
  )
}
