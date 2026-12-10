import { useState } from 'react'
import MissionCard from '../components/MissionCard'

const CATS = ['Todas', 'Programación', 'Bases de datos', 'IA']

export default function Missions({ missions, doneIds, onComplete, onPlay, query }) {
  const [cat, setCat] = useState('Todas')
  const q = query.trim().toLowerCase()
  const list = missions.filter(
    (m) =>
      (cat === 'Todas' || m.category === cat) &&
      (!q || `${m.title} ${m.description} ${m.category}`.toLowerCase().includes(q))
  )
  return (
    <div className="page">
      <h2 className="page-title">🎯 Mis Misiones</h2>
      <div className="chips">
        {CATS.map((c) => (
          <button key={c} className={`chip ${cat === c ? 'on' : ''}`} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <div className="mission-grid">
        {list.map((m) => (
          <MissionCard key={m.id} mission={m} completed={doneIds.has(m.id)} onComplete={onComplete} onPlay={onPlay} />
        ))}
      </div>
      {list.length === 0 && <p className="empty">No hay misiones con ese filtro. Prueba otra categoría o búsqueda.</p>}
    </div>
  )
}
