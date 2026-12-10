// Reglas del juego: 1000 XP por nivel
export const XP_PER_LEVEL = 1000

export const levelTitle = (level) => {
  if (level >= 12) return 'Aprendiz Legendario'
  if (level >= 8) return 'Maestro Forjador'
  if (level >= 5) return 'Aprendiz Avanzado'
  if (level >= 3) return 'Aprendiz'
  return 'Novato'
}

export const xpInLevel = (xp) => xp % XP_PER_LEVEL

export const formatPoints = (n) =>
  n >= 1000 ? `${(n / 1000).toFixed(1).replace('.0', '')}K` : `${n}`

export const DIFFICULTY = {
  Principiante: { cls: 'easy', emoji: '</>' },
  Intermedio: { cls: 'mid', emoji: '🗄️' },
  Avanzado: { cls: 'hard', emoji: '🧠' },
}

// Logros calculados a partir del progreso del jugador
export const ACHIEVEMENTS = [
  { id: 'primer-paso', name: 'Primer Paso', pts: 100, icon: '🚀', check: (s) => s.completed >= 1 },
  { id: 'codigo-maestro', name: 'Código Maestro', pts: 200, icon: '</>', check: (s) => s.completedByCategory['Programación'] >= 2 },
  { id: 'mision-completada', name: 'Misión Completada', pts: 300, icon: '🏆', check: (s) => s.completed >= 4 },
  { id: 'leyenda-tech', name: 'Leyenda Tech', pts: 500, icon: '👑', check: (s) => s.level >= 3 },
]

export const evaluateAchievements = (stats) =>
  ACHIEVEMENTS.map((a) => ({ ...a, unlocked: a.check(stats) }))
