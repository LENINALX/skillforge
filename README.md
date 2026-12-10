# SkillForge ⚔️

Plataforma de aprendizaje gamificado (estilo RPG): misiones, XP, niveles, logros y ranking global en tiempo real.
Hecho con **Vite + React** y **Supabase** (Auth, Database, Realtime).

## 1. Supabase
1. Crea un proyecto en supabase.com.
2. Abre **SQL Editor**, pega todo `supabase/schema.sql` y ejecútalo.
3. En **Authentication → Providers → Email** desactiva *Confirm email* (para entrar al instante en el evento).
4. En **Project Settings → API** copia la URL y la *anon key*.

## 2. Local
```bash
cp .env.example .env     # pega tu URL y anon key
npm install
npm run dev
```

## 3. Deploy (Vercel / Netlify)
Build: `npm run build` · Salida: `dist`
Variables de entorno: `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`.

## Cómo funciona
- `complete_mission()` (función SQL `security definer`) suma XP y sube de nivel (1000 XP/nivel). El cliente no puede editar su XP.
- El ranking se actualiza en vivo con Supabase Realtime sobre la tabla `profiles`.
- Los logros se calculan a partir de las misiones completadas y el nivel.
