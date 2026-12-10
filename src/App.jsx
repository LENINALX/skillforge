import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'
import AuthScreen from './components/AuthScreen'
import Dashboard from './Dashboard'

export default function App() {
  const [session, setSession] = useState(undefined)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => sub.subscription.unsubscribe()
  }, [])

  if (session === undefined) return <div className="splash">Cargando SkillForge…</div>
  if (!session) return <AuthScreen />
  return <Dashboard user={session.user} />
}
