import { formatPoints } from '../game'

export default function ProgressCard({ stats, profile, myPosition, rankingSize, done }) {
  const pct = stats.total ? Math.round((stats.completed / stats.total) * 100) : 0
  const r = 52
  const c = 2 * Math.PI * r
  const topPct = myPosition && rankingSize ? Math.max(1, Math.ceil((myPosition / rankingSize) * 100)) : null

  // Gráfico de XP acumulado
  let acc = 0
  const pts = [0, ...done.map((d) => (acc += d.missions?.xp || 0))]
  const max = Math.max(...pts, 1)
  const W = 300
  const H = 90
  const line = pts
    .map((v, i) => `${(i / Math.max(pts.length - 1, 1)) * W},${H - (v / max) * (H - 10) - 5}`)
    .join(' ')

  return (
    <section className="card progress-card">
      <h3 className="card-title">📊 Tu Progreso</h3>
      <div className="progress-body">
        <svg viewBox="0 0 130 130" className="donut" aria-label={`${pct}% completado`}>
          <circle cx="65" cy="65" r={r} className="donut-bg" />
          <circle
            cx="65" cy="65" r={r}
            className="donut-fg"
            strokeDasharray={c}
            strokeDashoffset={c - (c * pct) / 100}
            transform="rotate(-90 65 65)"
          />
          <text x="65" y="72" textAnchor="middle">{pct}%</text>
        </svg>
        <ul className="progress-list">
          <li>✅ Misiones: <b>{stats.completed} / {stats.total}</b></li>
          <li>⭐ Puntos: <b>{formatPoints(profile.xp)}</b></li>
          <li>🏆 Rango: <b>{topPct ? `Top ${topPct}%` : '—'}</b></li>
        </ul>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="spark" preserveAspectRatio="none">
        <polygon points={`0,${H} ${line} ${W},${H}`} className="spark-fill" />
        <polyline points={line} className="spark-line" />
      </svg>
    </section>
  )
}
