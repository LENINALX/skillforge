import { useEffect, useState } from 'react'
import { supabase, supabaseConfigError } from './supabaseClient'
import AuthScreen from './components/AuthScreen'
import Dashboard from './Dashboard'
import PreviewDashboard from './PreviewDashboard'

export default function App() {
  const [session, setSession] = useState(undefined)
  const [authError, setAuthError] = useState('')
  const [showAuth, setShowAuth] = useState(false)

  useEffect(() => {
    if (supabaseConfigError) return
    let active = true
    supabase.auth.getSession()
      .then(({ data, error }) => {
        if (!active) return
        if (error) setAuthError(error.message)
        setSession(data?.session || null)
      })
      .catch((error) => {
        if (!active) return
        setAuthError(error.message || 'No se pudo conectar con Supabase.')
        setSession(null)
      })
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => {
      active = false
      sub.subscription.unsubscribe()
    }
  }, [])

  if (supabaseConfigError) return <div className="config-error"><div className="config-error-card"><strong>Falta configurar Supabase</strong><p>{supabaseConfigError}</p><small>En Vercel: Settings → Environment Variables. Usa la URL del proyecto y la clave anon/public.</small></div></div>
  if (session === undefined) return <div className="splash">Cargando SkillForge…</div>
  if (!session) return showAuth
    ? <AuthScreen initialError={authError} onBack={() => setShowAuth(false)} />
    : <PreviewDashboard onStart={() => setShowAuth(true)} />
  return <Dashboard user={session.user} />
}
