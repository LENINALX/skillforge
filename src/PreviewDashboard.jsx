import Logo from './components/Logo'
import LevelCard from './components/LevelCard'
import ProgressCard from './components/ProgressCard'
import MissionCard from './components/MissionCard'
import RankingCard from './components/RankingCard'
import AchievementsCard from './components/AchievementsCard'
import { ACHIEVEMENTS } from './game'
import { useState } from 'react'
import MissionGame from './components/MissionGame'

const sampleProfile = { username: 'Nuevo jugador', level: 12, xp: 1720 }
const sampleMissions = [
  { id: 'preview-code', title: 'Introducción a la Programación', description: 'Aprende los fundamentos con retos prácticos.', difficulty: 'Principiante', category: 'Programación', xp: 100 },
  { id: 'preview-db', title: 'Bases de Datos con Supabase', description: 'Gestiona datos y crea tu propia app.', difficulty: 'Intermedio', category: 'Bases de datos', xp: 250 },
  { id: 'preview-ai', title: 'IA en tus proyectos', description: 'Integra inteligencia artificial en tus apps.', difficulty: 'Avanzado', category: 'IA', xp: 500 },
]
const sampleRanking = [
  { id: 'demo-1', username: 'NovaDev', xp: 12500, level: 13 },
  { id: 'demo-2', username: 'CodeZero', xp: 11800, level: 12 },
  { id: 'demo-3', username: 'PixelMaster', xp: 10900, level: 11 },
]
const sampleDone = [
  { mission_id: 'a', missions: { xp: 100 } },
  { mission_id: 'b', missions: { xp: 200 } },
  { mission_id: 'c', missions: { xp: 150 } },
]
const sampleStats = { completed: 7, total: 10, level: 12, completedByCategory: { Programación: 2 } }
const sampleAchievements = ACHIEVEMENTS.map((achievement, i) => ({ ...achievement, unlocked: i < 3 }))

export default function PreviewDashboard({ onStart }) {
  const [activeMission, setActiveMission] = useState(null)
  const startFromNav = () => onStart()
  const tryMission = (mission) => setActiveMission(mission)

  return (
    <div className="app preview-app">
      <aside className="sidebar">
        <Logo />
        <nav aria-label="Vista previa del sistema">
          {[
            ['⌂', 'Inicio'], ['◎', 'Mis Misiones'], ['♟', 'Mi Perfil'],
            ['♜', 'Ranking'], ['✦', 'Logros'], ['⚙', 'Configuración'],
          ].map(([icon, label], index) => (
            <button key={label} className={`nav-item ${index === 0 ? 'active' : ''}`} onClick={startFromNav}>
              <span className="nav-icon">{icon}</span>{label}
            </button>
          ))}
        </nav>
        <div className="slogan">Aprende.<br />Mejora. Gana.</div>
      </aside>
      <main className="main">
        <header className="topbar">
          <label className="search"><span>⌕</span><input readOnly placeholder="Buscar habilidades, cursos o misiones…" /></label>
          <div className="topbar-right">
            <button className="bell" aria-label="Iniciar sesión" onClick={onStart}>♧</button>
            <button className="user-chip preview-user" onClick={onStart}><span className="avatar">N</span><strong>Invitado</strong><span className="logout">⌄</span></button>
          </div>
        </header>
        <div className="preview-note"><span>VISTA PREVIA</span> Así se verá tu espacio de aprendizaje. Inicia sesión para guardar tu progreso.</div>
        <div className="grid-home">
          <section className="hero">
            <div className="hero-text">
              <h1>Bienvenido a <span>SkillForge</span></h1>
              <p>Convierte el aprendizaje en una aventura épica 🚀</p>
              <button className="btn primary big" onClick={onStart}>Comenzar mi aventura →</button>
            </div>
            <div className="hero-art" aria-hidden="true"><div className="tower" /><div className="orb" /></div>
          </section>
          <div className="side-col">
            <LevelCard profile={sampleProfile} days={24} achievementsCount={12} />
            <ProgressCard stats={sampleStats} profile={sampleProfile} myPosition={4} rankingSize={40} done={sampleDone} />
          </div>
          <section className="featured">
            <div className="card-head"><h3 className="section-title">🎯 Misiones Destacadas</h3><button className="link" onClick={onStart}>Ver todas →</button></div>
            <div className="mission-row">
              {sampleMissions.map((mission) => <MissionCard key={mission.id} mission={mission} completed={false} onComplete={() => {}} onPlay={tryMission} />)}
            </div>
          </section>
          <div className="bottom-row">
            <RankingCard ranking={sampleRanking} userId="preview-user" onMore={onStart} />
            <AchievementsCard achievements={sampleAchievements} onMore={onStart} />
          </div>
          <section className="cta-card"><h3>¡Sigue aprendiendo!</h3><p>Cada misión te acerca a la cima.</p><div className="trophy">🏆</div></section>
        </div>
        <div className="preview-footer"><span>Tu aventura comienza con un primer paso.</span><button className="btn primary" onClick={onStart}>Iniciar sesión / Crear cuenta</button></div>
      </main>
      {activeMission && <MissionGame mission={activeMission} onComplete={() => ({ ok: true })} onClose={() => setActiveMission(null)} />}
    </div>
  )
}
