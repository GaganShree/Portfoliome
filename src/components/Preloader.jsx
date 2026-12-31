import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { avatar, name } from '../data'

export function Preloader({ onDone }) {
  const reduce = useReducedMotion()
  const [phase, setPhase] = useState(reduce ? 'done' : 'loading')
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (reduce) {
      onDone?.()
      return
    }

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const start = performance.now()
    const totalMs = 1250
    let rafId
    let helloTimer
    let doneTimer

    const tick = now => {
      const t = Math.min(1, (now - start) / totalMs)
      const eased = 1 - Math.pow(1 - t, 3)
      setProgress(Math.round(eased * 100))

      if (t < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        // Brief beat at 100%, then show bouncing "Hello"
        helloTimer = setTimeout(() => {
          setPhase('hello')
          // Let "Hello" bounce & fade out into the site
          doneTimer = setTimeout(() => {
            setPhase('done')
            document.body.style.overflow = prevOverflow
            onDone?.()
          }, 1150)
        }, 160)
      }
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      clearTimeout(helloTimer)
      clearTimeout(doneTimer)
      document.body.style.overflow = prevOverflow
    }
  }, [reduce, onDone])

  if (reduce) return null

  const ringRadius = 46
  const ringCircumference = 2 * Math.PI * ringRadius
  const dashOffset = ringCircumference * (1 - progress / 100)

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="preloader"
          role="status"
          aria-label={`Loading ${name}`}
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg px-6"
        >
          {/* Soft warm ambient glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute h-[400px] w-[400px] rounded-full opacity-[0.14] blur-[120px]"
            style={{ background: 'radial-gradient(circle, rgb(var(--accent)), transparent 70%)' }}
          />

          <AnimatePresence mode="wait">
            {phase === 'loading' && (
              <motion.div
                key="loader-content"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
                className="flex flex-col items-center"
              >
                {/* Portrait with smooth honey progress ring */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="relative grid h-28 w-28 place-items-center"
                >
                  <svg
                    aria-hidden
                    viewBox="0 0 104 104"
                    className="absolute inset-0 h-full w-full -rotate-90"
                  >
                    <circle
                      cx="52"
                      cy="52"
                      r={ringRadius}
                      fill="none"
                      stroke="#362f29"
                      strokeWidth="2.5"
                    />
                    <circle
                      cx="52"
                      cy="52"
                      r={ringRadius}
                      fill="none"
                      stroke="rgb(var(--accent))"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeDasharray={ringCircumference}
                      strokeDashoffset={dashOffset}
                    />
                  </svg>

                  <div className="h-20 w-20 overflow-hidden rounded-full bg-[#ffd000]">
                    <img
                      src={avatar}
                      alt={name}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </motion.div>

                {/* Masked name reveal */}
                <div className="mt-6 overflow-hidden">
                  <motion.p
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
                  >
                    {name}
                  </motion.p>
                </div>

                {/* Subtle progress bar */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.35 }}
                  className="mt-5 flex w-44 items-center gap-3"
                >
                  <div className="h-px flex-1 overflow-hidden bg-line">
                    <div
                      className="h-full bg-amber"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <span className="w-9 text-right font-mono text-[11px] text-mute">
                    {progress}%
                  </span>
                </motion.div>
              </motion.div>
            )}

            {phase === 'hello' && (
              <motion.p
                key="hello-word"
                initial={{ opacity: 0, y: 24, scale: 0.8 }}
                animate={{
                  opacity: [0, 1, 1],
                  y: [24, -14, 0],
                  scale: [0.8, 1.08, 1],
                }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.4 } }}
                transition={{
                  duration: 0.72,
                  times: [0, 0.55, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-display text-6xl font-semibold tracking-tight text-ink sm:text-7xl md:text-8xl"
              >
                Hello<span className="text-amber">.</span>
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
