import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL?.trim()
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim()

export const supabaseConfigError = !url || !anonKey
  ? 'Faltan VITE_SUPABASE_URL o VITE_SUPABASE_ANON_KEY. Añádelas en las variables de entorno de Vercel y vuelve a desplegar.'
  : null

// Evita que una configuración faltante provoque una pantalla en blanco durante
// el despliegue. App muestra el aviso antes de usar el cliente.
export const supabase = createClient(
  url || 'https://placeholder.supabase.co',
  anonKey || 'placeholder-anon-key'
)
