import Logo from './Logo'

const ITEMS = [
  { id: 'inicio', label: 'Inicio', icon: '🏠' },
  { id: 'misiones', label: 'Mis Misiones', icon: '🎯' },
  { id: 'perfil', label: 'Mi Perfil', icon: '👤' },
  { id: 'ranking', label: 'Ranking', icon: '🏆' },
  { id: 'logros', label: 'Logros', icon: '🎖️' },
  { id: 'config', label: 'Configuración', icon: '⚙️' },
]

export default function Sidebar({ page, setPage }) {
  return (
    <aside className="sidebar">
      <Logo />
      <nav>
        {ITEMS.map((it) => (
          <button
            key={it.id}
            className={`nav-item ${page === it.id ? 'active' : ''}`}
            onClick={() => setPage(it.id)}
          >
            <span className="nav-icon">{it.icon}</span>
            {it.label}
          </button>
        ))}
      </nav>
      <div className="slogan">Aprende.<br />Mejora. Gana.</div>
    </aside>
  )
}
