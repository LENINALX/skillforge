import { Badge } from '../components/AchievementsCard'

const HINTS = {
  'primer-paso': 'Completa tu primera misión.',
  'codigo-maestro': 'Completa 2 misiones de Programación.',
  'mision-completada': 'Completa 4 misiones en total.',
  'leyenda-tech': 'Alcanza el nivel 3.',
}

export default function AchievementsPage({ achievements }) {
  return (
    <div className="page">
      <h2 className="page-title">🎖️ Logros</h2>
      <div className="ach-grid">
        {achievements.map((a) => (
          <div key={a.id} className="card ach">
            <Badge a={a} />
            <p className="muted">{a.unlocked ? '¡Desbloqueado!' : HINTS[a.id]}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
