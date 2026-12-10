import MissionCard from '../components/MissionCard'
import LevelCard from '../components/LevelCard'
import ProgressCard from '../components/ProgressCard'
import RankingCard from '../components/RankingCard'
import AchievementsCard from '../components/AchievementsCard'

export default function Home(p) {
  const days = Math.max(1, Math.ceil((Date.now() - new Date(p.user.created_at).getTime()) / 86400000))
  const unlocked = p.achievements.filter((a) => a.unlocked).length
  // Una misión destacada por dificultad (la primera sin completar, o la primera)
  const featured = ['Principiante', 'Intermedio', 'Avanzado']
    .map((d) => {
      const list = p.missions.filter((m) => m.difficulty === d)
      return list.find((m) => !p.doneIds.has(m.id)) || list[0]
    })
    .filter(Boolean)

  return (
    <div className="grid-home">
      <section className="hero">
        <div className="hero-text">
          <h1>Bienvenido a <span>SkillForge</span></h1>
          <p>Convierte el aprendizaje en una aventura épica 🚀</p>
          <button className="btn primary big" onClick={() => p.setPage('misiones')}>Explorar Misiones →</button>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="tower" />
          <div className="orb" />
        </div>
      </section>

      <div className="side-col">
        <LevelCard profile={p.profile} days={days} achievementsCount={unlocked} />
        <ProgressCard stats={p.stats} profile={p.profile} myPosition={p.myPosition} rankingSize={p.ranking.length} done={p.done} />
      </div>

      <section className="featured">
        <div className="card-head">
          <h3 className="section-title">🎯 Misiones Destacadas</h3>
          <button className="link" onClick={() => p.setPage('misiones')}>Ver todas →</button>
        </div>
        <div className="mission-row">
          {featured.map((m) => (
            <MissionCard key={m.id} mission={m} completed={p.doneIds.has(m.id)} onComplete={p.onComplete} onPlay={p.onPlay} />
          ))}
        </div>
      </section>

      <div className="bottom-row">
        <RankingCard ranking={p.ranking} userId={p.user.id} onMore={() => p.setPage('ranking')} />
        <AchievementsCard achievements={p.achievements} onMore={() => p.setPage('logros')} />
      </div>

      <section className="cta-card">
        <h3>¡Sigue aprendiendo!</h3>
        <p>Cada misión te acerca a la cima.</p>
        <div className="trophy">🏆</div>
      </section>
    </div>
  )
}
