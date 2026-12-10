import { useState } from 'react'
import { supabase } from '../supabaseClient'
import Logo from './Logo'

export default function AuthScreen({ initialError = '', onBack }) {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [username, setUsername] = useState('')
  const [msg, setMsg] = useState(initialError ? { type: 'error', text: initialError } : null)
  const [busy, setBusy] = useState(false)

  const submit = async () => {
    if (!email.trim() || !password) {
      setMsg({ type: 'error', text: 'Escribe tu correo y contraseña para continuar.' })
      return
    }
    setBusy(true)
    setMsg(null)
    try {
      let error
      if (mode === 'login') {
        ;({ error } = await supabase.auth.signInWithPassword({ email: email.trim(), password }))
      } else {
        const res = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { data: { username: username.trim() || email.split('@')[0] } },
        })
        error = res.error
        if (!error && !res.data.session) {
          setMsg({ type: 'ok', text: 'Cuenta creada. Revisa tu correo para confirmarla.' })
        }
      }
      if (error) setMsg({ type: 'error', text: error.message })
    } catch (error) {
      setMsg({ type: 'error', text: error.message || 'No se pudo conectar con Supabase. Revisa tu conexión e inténtalo de nuevo.' })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-hero">
        <Logo />
        {onBack && <button className="link auth-back" onClick={onBack}>← Volver a la vista previa</button>}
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
        <input type="email" autoComplete="email" placeholder="Correo" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input
          type="password"
          autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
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
