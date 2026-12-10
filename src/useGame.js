import { useCallback, useEffect, useMemo, useState } from 'react'
import { supabase } from './supabaseClient'
import { evaluateAchievements } from './game'

// Carga y mantiene todo el estado del jugador desde Supabase
export function useGame(user) {
  const [profile, setProfile] = useState(null)
  const [missions, setMissions] = useState([])
  const [done, setDone] = useState([]) // [{mission_id, completed_at, missions:{xp}}]
  const [ranking, setRanking] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  const loadRanking = useCallback(async () => {
    const { data } = await supabase
      .from('profiles')
      .select('id, username, xp, level')
      .order('xp', { ascending: false })
      .limit(50)
    setRanking(data || [])
  }, [])

  const loadMine = useCallback(async () => {
    const [p, m, d] = await Promise.all([
      supabase.from('profiles').select('*').eq('id', user.id).single(),
      supabase.from('missions').select('*').order('xp', { ascending: true }),
      supabase
        .from('user_missions')
        .select('mission_id, completed_at, missions(xp)')
        .eq('user_id', user.id)
        .order('completed_at', { ascending: true }),
    ])
    setProfile(p.data)
    setMissions(m.data || [])
    setDone(d.data || [])
  }, [user.id])

  useEffect(() => {
    let active = true
    ;(async () => {
      try {
        await Promise.all([loadMine(), loadRanking()])
      } catch (error) {
        if (active) setLoadError(error.message || 'No se pudieron cargar tus datos.')
      } finally {
        if (active) setLoading(false)
      }
    })()

    // Ranking en tiempo real
    const channel = supabase
      .channel('ranking-live')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'profiles' }, () => {
        loadRanking()
      })
      .subscribe()

    return () => {
      active = false
      supabase.removeChannel(channel)
    }
  }, [loadMine, loadRanking])

  const completeMission = useCallback(
    async (missionId) => {
      const { error } = await supabase.rpc('complete_mission', { p_mission_id: missionId })
      if (error) {
        return { ok: false, message: error.code === '23505' ? 'Esta misión ya está completada.' : error.message }
      }
      await Promise.all([loadMine(), loadRanking()])
      return { ok: true }
    },
    [loadMine, loadRanking]
  )

  const doneIds = useMemo(() => new Set(done.map((d) => d.mission_id)), [done])

  const stats = useMemo(() => {
    const completedByCategory = {}
    missions.forEach((m) => {
      if (doneIds.has(m.id)) completedByCategory[m.category] = (completedByCategory[m.category] || 0) + 1
    })
    return {
      completed: done.length,
      total: missions.length,
      level: profile?.level || 1,
      completedByCategory,
    }
  }, [missions, done, doneIds, profile])

  const achievements = useMemo(() => evaluateAchievements(stats), [stats])

  const myPosition = useMemo(() => {
    const i = ranking.findIndex((r) => r.id === user.id)
    return i === -1 ? null : i + 1
  }, [ranking, user.id])

  return { profile, missions, done, doneIds, ranking, loading, loadError, stats, achievements, myPosition, completeMission }
}
