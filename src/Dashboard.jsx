import { useState } from 'react'
import { supabase } from './supabaseClient'
import { useGame } from './useGame'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import Toast from './components/Toast'
import Home from './pages/Home'
import Missions from './pages/Missions'
import Profile from './pages/Profile'
import RankingPage from './pages/RankingPage'
import AchievementsPage from './pages/AchievementsPage'
import Settings from './pages/Settings'
import MissionGame from './components/MissionGame'

export default function Dashboard({ user }) {
  const game = useGame(user)
  const [page, setPage] = useState('inicio')
  const [query, setQuery] = useState('')
  const [toast, setToast] = useState(null)
  const [activeMission, setActiveMission] = useState(null)

  const notify = (message, type = 'ok') => {
    setToast({ message, type, key: Date.now() })
    setTimeout(() => setToast(null), 3200)
  }

  const onComplete = async (mission) => {
    const res = await game.completeMission(mission.id)
    if (res.ok) notify(`¡Misión completada! +${mission.xp} XP`)
    else notify(res.message, 'error')
    return res
  }

  if (game.loading) return <div className="splash">Forjando tu perfil…</div>
  if (!game.profile) return <div className="config-error"><div className="config-error-card"><strong>No se pudo cargar tu perfil</strong><p>{game.loadError || 'Comprueba que la tabla profiles y sus políticas estén creadas en Supabase.'}</p><button className="btn primary" onClick={() => window.location.reload()}>Volver a intentar</button><button className="link" onClick={() => supabase.auth.signOut()}>Cerrar sesión</button></div></div>

  const shared = { ...game, user, query, onComplete, onPlay: setActiveMission, setPage, notify }

  return (
    <div className="app">
      <Sidebar page={page} setPage={setPage} />
      <main className="main">
        <Topbar
          query={query}
          setQuery={(q) => {
            setQuery(q)
            if (q && page !== 'misiones') setPage('misiones')
          }}
          profile={game.profile}
          onLogout={() => supabase.auth.signOut()}
        />
        {page === 'inicio' && <Home {...shared} />}
        {page === 'misiones' && <Missions {...shared} />}
        {page === 'perfil' && <Profile {...shared} />}
        {page === 'ranking' && <RankingPage {...shared} />}
        {page === 'logros' && <AchievementsPage {...shared} />}
        {page === 'config' && <Settings {...shared} />}
      </main>
      {toast && <Toast key={toast.key} {...toast} />}
      {activeMission && <MissionGame mission={activeMission} onComplete={onComplete} onClose={() => setActiveMission(null)} />}
    </div>
  )
}
