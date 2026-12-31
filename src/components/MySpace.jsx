import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { avatar, tracks } from '../data'
import { Card, Reveal, Section } from './ui'

const formatTime = secs => {
  const s = Math.max(0, Math.floor(secs || 0))
  return `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`
}

function MusicPlayer({ onPlayingChange }) {
  const [idx, setIdx] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(0.5)
  const [muted, setMuted] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [duration, setDuration] = useState(tracks[0]?.duration || 180)

  const audioRef = useRef(null)
  const volRef = useRef(0.5)
  const synthRef = useRef({ ctx: null, gain: null, timer: null, step: 0 })

  const track = tracks[idx] || tracks[0]
  const hasRealAudio = Boolean(track?.src)
  const effectiveVol = muted ? 0 : volume
  volRef.current = effectiveVol

  useEffect(() => {
    onPlayingChange?.(playing)
  }, [playing, onPlayingChange])

  const stopSynth = useCallback(() => {
    const s = synthRef.current
    if (s.timer) {
      clearInterval(s.timer)
      s.timer = null
    }
    if (s.gain && s.ctx) {
      try {
        s.gain.gain.setTargetAtTime(0.0001, s.ctx.currentTime, 0.08)
      } catch {
        /* ignore */
      }
    }
  }, [])

  const startSynth = useCallback(
    currentTrack => {
      stopSynth()
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (!AudioCtx) return

      const s = synthRef.current
      if (!s.ctx) {
        s.ctx = new AudioCtx()
        s.gain = s.ctx.createGain()
        const filter = s.ctx.createBiquadFilter()
        filter.type = 'lowpass'
        filter.frequency.value = 1050
        s.gain.gain.value = 0.0001
        filter.connect(s.gain)
        s.gain.connect(s.ctx.destination)
        s.filter = filter
      }

      if (s.ctx.state === 'suspended') s.ctx.resume().catch(() => {})
      s.gain.gain.setTargetAtTime(volRef.current * 0.25, s.ctx.currentTime, 0.16)

      const chords = currentTrack.chords || [[220, 261.63, 329.63, 392]]
      const beatMs = (60 / (currentTrack.bpm || 72)) * 1000 * 4

      const triggerChord = () => {
        const ctx = s.ctx
        if (!ctx || !s.filter) return
        const chord = chords[s.step % chords.length]
        s.step += 1
        const now = ctx.currentTime
        const chordDur = beatMs / 1000

        chord.forEach((freq, i) => {
          const osc = ctx.createOscillator()
          const voiceGain = ctx.createGain()
          osc.type = i === 0 ? 'sine' : 'triangle'
          osc.frequency.setValueAtTime(freq * (i === 0 ? 0.5 : 1), now)

          voiceGain.gain.setValueAtTime(0.0001, now)
          voiceGain.gain.linearRampToValueAtTime(i === 0 ? 0.24 : 0.1, now + 0.14 + i * 0.05)
          voiceGain.gain.exponentialRampToValueAtTime(0.0001, now + chordDur * 0.96)

          osc.connect(voiceGain)
          voiceGain.connect(s.filter)
          osc.start(now + i * 0.03)
          osc.stop(now + chordDur)
        })
      }

      triggerChord()
      s.timer = setInterval(triggerChord, beatMs)
    },
    [stopSynth]
  )

  useEffect(() => {
    return () => {
      stopSynth()
      if (synthRef.current.ctx) synthRef.current.ctx.close().catch(() => {})
    }
  }, [stopSynth])

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = effectiveVol
    const s = synthRef.current
    if (s.gain && s.ctx && playing && !hasRealAudio) {
      s.gain.gain.setTargetAtTime(effectiveVol * 0.25, s.ctx.currentTime, 0.08)
    }
  }, [effectiveVol, playing, hasRealAudio])

  useEffect(() => {
    setDuration(track?.duration || 180)
    if (!playing) {
      stopSynth()
      audioRef.current?.pause()
      return
    }

    if (hasRealAudio) {
      stopSynth()
      const el = audioRef.current
      if (el) {
        el.play().catch(err => {
          if (err?.name !== 'AbortError') setPlaying(false)
        })
      }
    } else {
      audioRef.current?.pause()
      startSynth(track)
    }
  }, [playing, idx, hasRealAudio, track, startSynth, stopSynth])

  const nextTrack = useCallback(() => {
    setElapsed(0)
    setIdx(i => (i + 1) % tracks.length)
  }, [])

  const prevTrack = useCallback(() => {
    if (elapsed > 4) {
      setElapsed(0)
      if (audioRef.current && hasRealAudio) audioRef.current.currentTime = 0
      return
    }
    setElapsed(0)
    setIdx(i => (i - 1 + tracks.length) % tracks.length)
  }, [elapsed, hasRealAudio])

  useEffect(() => {
    if (!playing || hasRealAudio) return
    const t = setInterval(() => {
      setElapsed(e => {
        if (e + 1 >= duration) {
          nextTrack()
          return 0
        }
        return e + 1
      })
    }, 1000)
    return () => clearInterval(t)
  }, [playing, hasRealAudio, duration, nextTrack])

  const pct = duration > 0 ? Math.min(100, (elapsed / duration) * 100) : 0

  return (
    <Card className="p-6 sm:p-8">
      {hasRealAudio && (
        <audio
          ref={audioRef}
          src={track.src}
          preload="metadata"
          onTimeUpdate={e => setElapsed(e.currentTarget.currentTime)}
          onLoadedMetadata={e => {
            if (e.currentTarget.duration && Number.isFinite(e.currentTarget.duration)) {
              setDuration(e.currentTarget.duration)
            }
          }}
          onEnded={nextTrack}
        />
      )}

      {/* Disc + Track title */}
      <div className="flex flex-col items-center gap-6 sm:flex-row">
        <motion.div
          animate={playing ? { rotate: 360 } : { rotate: 0 }}
          transition={
            playing
              ? { repeat: Infinity, duration: 10, ease: 'linear' }
              : { duration: 0.4 }
          }
          className="relative grid h-24 w-24 shrink-0 place-items-center rounded-full border border-line bg-bg"
        >
          <img
            src={track.cover || avatar}
            alt={track.title}
            className="h-14 w-14 rounded-full object-cover object-top"
          />
          <span className="absolute h-2.5 w-2.5 rounded-full bg-surface" />
        </motion.div>

        <div className="min-w-0 flex-1 text-center sm:text-left">
          <p className="text-xs text-sky">{track.mood}</p>
          <h3 className="mt-1 truncate text-2xl font-semibold text-ink">{track.title}</h3>
          <p className="truncate text-sm text-mute">{track.artist}</p>
        </div>
      </div>

      {/* Progress */}
      <div className="mt-7">
        <div className="relative flex items-center">
          <div className="pointer-events-none absolute inset-x-0 h-1 overflow-hidden rounded-full bg-line">
            <div
              className="h-full rounded-full bg-amber transition-all duration-150"
              style={{ width: `${pct}%` }}
            />
          </div>
          <input
            type="range"
            min={0}
            max={duration}
            step={1}
            value={Math.min(elapsed, duration)}
            onChange={e => {
              const v = Number(e.target.value)
              setElapsed(v)
              if (audioRef.current && hasRealAudio) audioRef.current.currentTime = v
            }}
            aria-label="Track progress"
            className="relative z-10 h-4 w-full cursor-pointer opacity-0"
          />
        </div>
        <div className="mt-1.5 flex justify-between font-mono text-[11px] text-mute">
          <span>{formatTime(elapsed)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={prevTrack}
            aria-label="Previous track"
            className="grid h-9 w-9 place-items-center rounded-full text-mute transition-colors hover:bg-panel hover:text-ink"
          >
            <SkipBack className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setPlaying(p => !p)}
            aria-label={playing ? 'Pause music' : 'Play music'}
            className="grid h-12 w-12 place-items-center rounded-full bg-amber text-bg transition-opacity hover:opacity-90"
          >
            {playing ? (
              <Pause className="h-5 w-5 fill-current" />
            ) : (
              <Play className="ml-0.5 h-5 w-5 fill-current" />
            )}
          </button>

          <button
            type="button"
            onClick={nextTrack}
            aria-label="Next track"
            className="grid h-9 w-9 place-items-center rounded-full text-mute transition-colors hover:bg-panel hover:text-ink"
          >
            <SkipForward className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMuted(m => !m)}
            aria-label={muted ? 'Unmute' : 'Mute'}
            className="text-mute transition-colors hover:text-ink"
          >
            {muted || volume === 0 ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={muted ? 0 : volume}
            onChange={e => {
              setMuted(false)
              setVolume(Number(e.target.value))
            }}
            aria-label="Volume"
            className="h-1 w-20 cursor-pointer accent-amber"
          />
        </div>
      </div>

      {/* Simple playlist */}
      <ul className="mt-7 divide-y divide-line/50 border-t border-line/60 pt-2">
        {tracks.map((t, i) => {
          const active = i === idx
          return (
            <li key={t.id}>
              <button
                type="button"
                onClick={() => {
                  setElapsed(0)
                  setIdx(i)
                  setPlaying(true)
                }}
                className={`flex w-full items-center justify-between gap-3 py-3 text-left text-sm transition-colors ${
                  active ? 'text-amber' : 'text-mute hover:text-ink'
                }`}
              >
                <span className="min-w-0 truncate">
                  <span className="font-medium">{t.title}</span>
                  <span className="ml-2 hidden text-xs text-mute sm:inline">{t.artist}</span>
                </span>
                <span className="shrink-0 font-mono text-xs text-mute">
                  {active && playing ? 'Playing' : 'Play'}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}

const VIBES = ['Coding', 'Gaming', 'Listening', 'Chilling']

function ClockNoteCard({ isPlaying }) {
  const [now, setNow] = useState(() => new Date())
  const [vibe, setVibe] = useState('Coding')
  const [note, setNote] = useState(() => {
    try {
      return localStorage.getItem('gagan-space-note') ?? ''
    } catch {
      return ''
    }
  })

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    if (isPlaying) setVibe('Listening')
  }, [isPlaying])

  useEffect(() => {
    try {
      localStorage.setItem('gagan-space-note', note)
    } catch {
      /* ignore */
    }
  }, [note])

  const timeStr = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })
  const dateStr = now.toLocaleDateString([], {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
  })

  return (
    <Card className="flex h-full flex-col justify-between gap-6 p-6 sm:p-8">
      <div>
        <p className="text-xs text-mute">{dateStr}</p>
        <p className="mt-1 font-display text-4xl font-semibold tracking-tight text-ink">
          {timeStr}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {VIBES.map(v => (
            <button
              key={v}
              type="button"
              onClick={() => setVibe(v)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                vibe === v
                  ? 'bg-amber text-bg'
                  : 'bg-panel text-mute hover:text-ink'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col">
        <div className="mb-2 flex items-center justify-between text-xs text-mute">
          <span>Quick note</span>
          {note && (
            <button
              type="button"
              onClick={() => setNote('')}
              className="inline-flex items-center gap-1 hover:text-ink"
            >
              <RotateCcw className="h-3 w-3" />
              Clear
            </button>
          )}
        </div>
        <textarea
          value={note}
          onChange={e => setNote(e.target.value)}
          placeholder="Write an idea or thought..."
          aria-label="Personal note"
          className="min-h-[120px] flex-1 resize-none rounded-2xl border border-line/70 bg-bg/60 p-4 text-sm leading-relaxed text-ink placeholder:text-mute/60 focus:border-amber focus:outline-none"
        />
      </div>
    </Card>
  )
}

export function MySpace() {
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <Section
      id="space"
      title="My space"
      subtitle="A calm corner for music, time, and quick notes."
    >
      <div className="grid gap-6 md:grid-cols-[1.2fr_0.9fr]">
        <Reveal>
          <MusicPlayer onPlayingChange={setIsPlaying} />
        </Reveal>
        <Reveal delay={0.08}>
          <ClockNoteCard isPlaying={isPlaying} />
        </Reveal>
      </div>
    </Section>
  )
}
