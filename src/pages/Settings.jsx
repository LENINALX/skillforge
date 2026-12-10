import { useState } from 'react'
import { supabase } from '../supabaseClient'

export default function Settings({ profile, user, notify }) {
  const [name, setName] = useState(profile.username || '')
  const save = async () => {
    const { error } = await supabase.from('profiles').update({ username: name }).eq('id', user.id)
    if (error) notify(error.message, 'error')
    else notify('Nombre actualizado. Verás el cambio al recargar.')
  }
  return (
    <div className="page narrow">
      <h2 className="page-title">⚙️ Configuración</h2>
      <section className="card form">
        <label>Nombre de jugador</label>
        <input value={name} onChange={(e) => setName(e.target.value)} />
        <button className="btn primary" onClick={save}>Guardar cambios</button>
        <button className="btn ghost" onClick={() => supabase.auth.signOut()}>Cerrar sesión</button>
      </section>
    </div>
  )
}
