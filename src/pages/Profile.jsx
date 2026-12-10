import LevelCard from '../components/LevelCard'
import { levelTitle, formatPoints } from '../game'

export default function Profile({ profile, user, achievements, stats, myPosition }) {
  const days = Math.max(1, Math.ceil((Date.now() - new Date(user.created_at).getTime()) / 86400000))
  return (
    <div className="page narrow">
      <h2 className="page-title">👤 Mi Perfil</h2>
      <div className="profile-head card">
        <span className="avatar xl">{(profile.username || '?').charAt(0).toUpperCase()}</span>
        <div>
          <h3>{profile.username}</h3>
          <p className="muted">{user.email}</p>
          <p>{levelTitle(profile.level)} · Nivel {profile.level} · {formatPoints(profile.xp)} XP</p>
          <p className="muted">Posición global: {myPosition ? `#${myPosition}` : '—'} · Misiones: {stats.completed}/{stats.total}</p>
        </div>
      </div>
      <LevelCard profile={profile} days={days} achievementsCount={achievements.filter((a) => a.unlocked).length} />
    </div>
  )
}
