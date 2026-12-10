export default function Topbar({ query, setQuery, profile, onLogout }) {
  const initial = (profile.username || '?').charAt(0).toUpperCase()
  return (
    <header className="topbar">
      <label className="search">
        <span>🔍</span>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar habilidades, cursos o misiones…"
        />
      </label>
      <div className="topbar-right">
        <button className="bell" aria-label="Notificaciones">♧<i /></button>
        <div className="user-chip">
          <span className="avatar">{initial}</span>
          <strong>{profile.username}</strong>
          <button className="logout" onClick={onLogout} title="Cerrar sesión" aria-label="Cerrar sesión">⌄</button>
        </div>
      </div>
    </header>
  )
}
