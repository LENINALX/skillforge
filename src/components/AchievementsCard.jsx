export function Badge({ a }) {
  return (
    <div className={`badge ${a.unlocked ? '' : 'locked'}`}>
      <div className="hex">{a.icon}</div>
      <b>{a.name}</b>
      <small>+{a.pts} pts</small>
    </div>
  )
}

export default function AchievementsCard({ achievements, onMore }) {
  return (
    <section className="card">
      <div className="card-head">
        <h3 className="card-title">⭐ Tus Logros</h3>
        <button className="link" onClick={onMore}>Ver todos →</button>
      </div>
      <div className="badges">
        {achievements.map((a) => <Badge key={a.id} a={a} />)}
      </div>
    </section>
  )
}
