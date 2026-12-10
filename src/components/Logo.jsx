export default function Logo() {
  return (
    <div className="logo">
      <svg viewBox="0 0 120 90" width="104" height="78" aria-hidden="true">
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#38bdf8" />
            <stop offset="1" stopColor="#a855f7" />
          </linearGradient>
        </defs>
        <path d="M60 4c8 10 2 16 8 22-14-2-20-12-8-22z" fill="#f97316" opacity=".95" />
        <path d="M18 40c0-12 8-18 18-18h48c10 0 18 6 18 18l4 28c1 8-8 12-14 6l-10-10H38L28 74c-6 6-15 2-14-6z" fill="none" stroke="url(#lg)" strokeWidth="5" strokeLinejoin="round" />
        <path d="M36 42h14M43 35v14" stroke="url(#lg)" strokeWidth="5" strokeLinecap="round" />
        <circle cx="82" cy="40" r="4" fill="#38bdf8" />
        <circle cx="94" cy="48" r="4" fill="#a855f7" />
      </svg>
      <div className="logo-text">Skill<span>Forge</span></div>
    </div>
  )
}
