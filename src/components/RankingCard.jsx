import { formatPoints } from '../game'

export function RankingList({ ranking, userId, limit }) {
  const rows = limit ? ranking.slice(0, limit) : ranking
  return (
    <ul className="rank-list">
      {rows.map((r, i) => (
        <li key={r.id} className={`${i === 0 ? 'first' : ''} ${r.id === userId ? 'me' : ''}`}>
          <span className={`medal m${i + 1}`}>{i + 1}</span>
          <span className="avatar sm">{(r.username || '?').charAt(0).toUpperCase()}</span>
          <span className="rank-name">{r.username}{r.id === userId && ' (tú)'}</span>
          <span className="rank-pts">{formatPoints(r.xp)} pts</span>
        </li>
      ))}
      {rows.length === 0 && <li className="empty">Aún no hay jugadores. ¡Sé el primero!</li>}
    </ul>
  )
}

export default function RankingCard({ ranking, userId, onMore }) {
  return (
    <section className="card">
      <div className="card-head">
        <h3 className="card-title">🏆 Ranking Global</h3>
        <button className="link" onClick={onMore}>Ver ranking →</button>
      </div>
      <RankingList ranking={ranking} userId={userId} limit={3} />
    </section>
  )
}
