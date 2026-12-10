import { XP_PER_LEVEL, levelTitle, xpInLevel, formatPoints } from '../game'

export default function LevelCard({ profile, days, achievementsCount }) {
  const inLevel = xpInLevel(profile.xp)
  const pct = Math.round((inLevel / XP_PER_LEVEL) * 100)
  return (
    <section className="card level-card">
      <div className="level-top">
        <div>
          <div className="crown">👑</div>
          <h2>Nivel {profile.level}</h2>
          <p className="muted">{levelTitle(profile.level)}</p>
        </div>
        <div className="gem">💎</div>
      </div>
      <div className="xpbar"><div style={{ width: `${pct}%` }} /></div>
      <div className="xp-text">{inLevel} / {XP_PER_LEVEL} XP</div>
      <div className="mini-stats">
        <div><span>🔥</span><b>{days}</b><small>Días Activos</small></div>
        <div><span>⭐</span><b>{formatPoints(profile.xp)}</b><small>Puntos</small></div>
        <div><span>🏅</span><b>{achievementsCount}</b><small>Logros</small></div>
      </div>
    </section>
  )
}
