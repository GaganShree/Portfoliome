export function Atmosphere() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Soft warm overhead candlelit glow */}
      <div
        className="absolute -top-48 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full opacity-[0.09] blur-[140px] transition-colors duration-700"
        style={{ background: 'radial-gradient(circle, rgb(var(--accent)), transparent 70%)' }}
      />
      {/* Gentle secondary warmth bottom-right */}
      <div
        className="absolute bottom-[-180px] right-[-160px] h-[480px] w-[480px] rounded-full opacity-[0.06] blur-[140px] transition-colors duration-700"
        style={{ background: 'radial-gradient(circle, rgb(var(--accent-2)), transparent 70%)' }}
      />
    </div>
  )
}
