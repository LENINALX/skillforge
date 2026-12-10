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

export default function Dashboard({ user }) {
  const game = useGame(user)
  const [page, setPage] = useState('inicio')
  const [query, setQuery] = useState('')
  const [toast, setToast] = useState(null)

  const notify = (message, type = 'ok') => {
    setToast({ message, type, key: Date.now() })
    setTimeout(() => setToast(null), 3200)
  }

  const onComplete = async (mission) => {
    const res = await game.completeMission(mission.id)
    if (res.ok) notify(`¡Misión completada! +${mission.xp} XP`)
    else notify(res.message, 'error')
  }

  if (game.loading || !game.profile) return <div className="splash">Forjando tu perfil…</div>

  const shared = { ...game, user, query, onComplete, setPage, notify }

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
    </div>
  )
}
