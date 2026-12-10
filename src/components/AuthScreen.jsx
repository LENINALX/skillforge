import { useState } from 'react'
import { supabase } from '../supabaseClient'
import Logo from './Logo'

export default function AuthScreen() {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [username, setUsername] = useState('')
  const [msg, setMsg] = useState(null)
  const [busy, setBusy] = useState(false)

  const submit = async () => {
    setBusy(true)
    setMsg(null)
    let error
    if (mode === 'login') {
      ;({ error } = await supabase.auth.signInWithPassword({ email, password }))
    } else {
      const res = await supabase.auth.signUp({
        email,
        password,
        options: { data: { username: username || email.split('@')[0] } },
      })
      error = res.error
      if (!error && !res.data.session) {
        setMsg({ type: 'ok', text: 'Cuenta creada. Revisa tu correo para confirmarla (o desactiva "Confirm email" en Supabase).' })
      }
    }
    if (error) setMsg({ type: 'error', text: error.message })
    setBusy(false)
  }

  return (
    <div className="auth-wrap">
      <div className="auth-hero">
        <Logo />
        <h1>Convierte el aprendizaje en una aventura épica 🚀</h1>
        <p>Completa misiones, gana XP, sube de nivel y escala el ranking global.</p>
        <ul>
          <li>🎯 Misiones por dificultad</li>
          <li>⚡ XP, niveles y logros</li>
          <li>🏆 Ranking en tiempo real</li>
        </ul>
      </div>
      <div className="auth-card">
        <h2>{mode === 'login' ? 'Entra a tu aventura' : 'Crea tu perfil de jugador'}</h2>
        {mode === 'signup' && (
          <input placeholder="Nombre de jugador" value={username} onChange={(e) => setUsername(e.target.value)} />
        )}
        <input type="email" placeholder="Correo" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input
          type="password"
          placeholder="Contraseña (mínimo 6 caracteres)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
        />
        <button className="btn primary big" onClick={submit} disabled={busy}>
          {busy ? 'Un momento…' : mode === 'login' ? 'Comenzar' : 'Crear cuenta'}
        </button>
        {msg && <p className={`msg ${msg.type}`}>{msg.text}</p>}
        <button className="link" onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}>
          {mode === 'login' ? '¿Primera vez? Crea tu cuenta' : 'Ya tengo cuenta'}
        </button>
      </div>
    </div>
  )
}
