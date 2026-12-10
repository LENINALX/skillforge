import { DIFFICULTY } from '../game'

export default function MissionCard({ mission, completed, onComplete, onPlay }) {
  const d = DIFFICULTY[mission.difficulty] || DIFFICULTY.Principiante
  return (
    <article className={`mission ${d.cls} ${completed ? 'is-done' : ''}`}>
      <div className="mission-art">
        <span className={`tag ${d.cls}`}>{mission.difficulty}</span>
        <span className="art-icon">{d.emoji}</span>
      </div>
      <h3>{mission.title}</h3>
      <p>{mission.description}</p>
      <div className="mission-foot">
        <span className="xp-badge"><b>XP</b> +{mission.xp}</span>
        {completed ? (
          <span className="btn done">✓ Completada</span>
        ) : (
          <button className="btn primary" onClick={() => onPlay ? onPlay(mission) : onComplete(mission)}>Jugar ▶</button>
        )}
      </div>
    </article>
  )
}
