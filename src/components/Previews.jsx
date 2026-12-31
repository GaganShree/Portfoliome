import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send } from 'lucide-react'

const REPLIES = [
  'Nice! Real-time messages still feel fun to build.',
  'GutarGu was my first big build back in Class 10.',
  'Sounds cool — always up for new ideas.',
]

function ChatPreview() {
  const [messages, setMessages] = useState([
    { from: 'them', text: 'Hey, GutarGu build is completed.' },
    { from: 'me', text: 'Wait, it updates live?' },
    { from: 'them', text: 'Try sending a message below.' },
  ])
  const [draft, setDraft] = useState('')

  const send = e => {
    e.preventDefault()
    e.stopPropagation()
    const text = draft.trim()
    if (!text) return
    setMessages(m => [...m.slice(-4), { from: 'me', text }])
    setDraft('')
    setTimeout(() => {
      const reply = REPLIES[Math.floor(Math.random() * REPLIES.length)]
      setMessages(m => [...m.slice(-4), { from: 'them', text: reply }])
    }, 450)
  }

  return (
    <div
      onClick={e => e.stopPropagation()}
      className="flex h-full min-h-[250px] flex-col justify-between bg-bg/60 p-5"
    >
      <div className="flex flex-1 flex-col justify-end gap-2 py-2">
        {messages.map((m, i) => (
          <motion.div
            key={`${i}-${m.text}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className={`max-w-[82%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed ${
              m.from === 'me'
                ? 'self-end rounded-br-sm bg-amber font-medium text-bg'
                : 'self-start rounded-bl-sm bg-panel text-ink'
            }`}
          >
            {m.text}
          </motion.div>
        ))}
      </div>

      <form onSubmit={send} className="mt-3 flex items-center gap-2">
        <input
          value={draft}
          onChange={e => setDraft(e.target.value)}
          placeholder="Say hello..."
          aria-label="Send a message in the GutarGu preview"
          className="w-full rounded-full border border-line/80 bg-surface px-3.5 py-2 text-xs text-ink placeholder:text-mute/70 focus:border-amber focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Send message"
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-amber text-bg transition-opacity hover:opacity-90"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>
    </div>
  )
}

function NivasPreview() {
  return (
    <div className="grid h-full min-h-[200px] place-items-center bg-bg/50 p-6">
      <div className="grid w-full max-w-[260px] grid-cols-3 gap-2.5">
        <div className="col-span-2 rounded-2xl bg-panel p-4">
          <div className="h-2 w-12 rounded-full bg-amber/70" />
          <div className="mt-2.5 h-1.5 w-20 rounded-full bg-line" />
        </div>
        <div className="rounded-2xl bg-panel p-4">
          <div className="h-2 w-6 rounded-full bg-sky/70" />
        </div>
        <div className="rounded-2xl bg-panel p-4" />
        <div className="col-span-2 rounded-2xl bg-panel/70 p-4">
          <div className="h-1.5 w-16 rounded-full bg-line" />
        </div>
      </div>
    </div>
  )
}

function ViloPreview() {
  return (
    <div className="grid h-full min-h-[200px] place-items-center bg-bg/50 p-6">
      <div className="flex items-center gap-3">
        {[0, 1, 2].map(i => (
          <div
            key={i}
            className={`rounded-2xl transition-transform ${
              i === 1
                ? 'h-24 w-20 border border-amber/40 bg-panel'
                : 'h-20 w-16 bg-panel/60'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

export function ProjectPreview({ project }) {
  if (project.image) {
    return (
      <div className="h-full min-h-[200px] overflow-hidden bg-bg">
        <img
          src={project.image}
          alt={`${project.name} screenshot`}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
    )
  }

  if (project.preview === 'chat') return <ChatPreview />
  if (project.preview === 'nivas') return <NivasPreview />
  return <ViloPreview />
}
