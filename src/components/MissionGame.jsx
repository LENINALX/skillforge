import { useMemo, useState } from 'react'

const GAMES = {
  'Introducción a la Programación': {
    type: 'choice', title: 'El primer hechizo', instruction: '¿Qué instrucción muestra un mensaje en la consola de JavaScript?', options: ['console.log("Hola")', 'print.console("Hola")', 'show("Hola")'], answer: 0, success: '¡La consola respondió! Ya diste tu primer paso como programador.'
  },
  'Variables y funciones': {
    type: 'code', title: 'Repara el contador', instruction: 'Completa la función para que devuelva el doble del número recibido.', before: 'function doble(numero) {', after: '}', answer: 'return numero * 2', success: '¡Función reparada! El contador ahora funciona.'
  },
  'Bases de Datos con Supabase': {
    type: 'choice', title: 'Encuentra la tabla', instruction: 'Tu app guarda los perfiles en una tabla llamada profiles. ¿Qué consulta trae todos los perfiles?', options: ['SELECT * FROM profiles;', 'GET ALL profiles;', 'OPEN profiles;'], answer: 0, success: '¡Datos encontrados! Supabase ya tiene los perfiles listos.'
  },
  'Consultas SQL': {
    type: 'order', title: 'Ordena la consulta', instruction: 'Toca las piezas en el orden correcto para mostrar las misiones con más XP primero.', pieces: ['ORDER BY xp DESC', 'SELECT *', 'FROM missions'], answer: ['SELECT *', 'FROM missions', 'ORDER BY xp DESC'], success: '¡Consulta ejecutada! Las misiones aparecen de mayor a menor XP.'
  },
  'IA en tus proyectos': {
    type: 'choice', title: 'Guía al asistente IA', instruction: '¿Qué instrucción ayuda más a una IA a recomendar un proyecto de programación?', options: ['Dame una idea.', 'Sugiere 3 proyectos para principiantes que usen JavaScript y explica cada uno en una frase.', 'Sorpréndeme con algo.'], answer: 1, success: '¡Buen prompt! Un objetivo y límites claros producen mejores ideas.'
  },
  'Prompt Engineering': {
    type: 'choice', title: 'El prompt perfecto', instruction: 'Quieres un resumen corto para estudiar. ¿Qué prompt da mejor contexto y formato?', options: ['Resume esto.', 'Actúa como tutor. Resume el texto en 3 viñetas sencillas para un estudiante principiante.', 'Hazlo más pequeño, rápido.'], answer: 1, success: '¡Prompt afinado! El rol, el público y el formato orientan la respuesta.'
  },
}

const fallbackGame = {
  type: 'choice', title: 'Desafío relámpago', instruction: '¿Qué hábito ayuda más a aprender una habilidad nueva?',
  options: ['Practicar con retos pequeños y constantes', 'Leer el título una vez', 'Evitar equivocarse'], answer: 0,
  success: '¡Desafío superado! La práctica constante hace la diferencia.'
}

export default function MissionGame({ mission, onClose, onComplete }) {
  const game = useMemo(() => GAMES[mission.title] || fallbackGame, [mission.title])
  const [selection, setSelection] = useState(null)
  const [ordered, setOrdered] = useState([])
  const [code, setCode] = useState('')
  const [result, setResult] = useState(null)
  const [saving, setSaving] = useState(false)

  const check = async () => {
    const passed = game.type === 'choice'
      ? selection === game.answer
      : game.type === 'order'
        ? ordered.join('|') === game.answer.join('|')
        : code.trim().replace(/\s+/g, ' ') === game.answer

    if (!passed) {
      setResult({ ok: false, text: 'Casi. Revisa tu respuesta e inténtalo otra vez.' })
      return
    }

    setSaving(true)
    const response = await onComplete(mission)
    setSaving(false)
    if (response?.ok === false) {
      setResult({ ok: false, text: response.message || 'No se pudo guardar el resultado. Inténtalo otra vez.' })
      return
    }
    setResult({ ok: true, text: game.success })
  }

  const addPiece = (piece) => setOrdered((current) => current.includes(piece) ? current : [...current, piece])

  return (
    <div className="game-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="game-modal" role="dialog" aria-modal="true" aria-labelledby="game-title">
        <div className="game-top"><div><span className="game-kicker">RETO DE MISIÓN · +{mission.xp} XP</span><h2 id="game-title">{game.title}</h2></div><button className="game-close" onClick={onClose} aria-label="Cerrar">×</button></div>
        <p className="game-instruction">{game.instruction}</p>

        {game.type === 'choice' && <div className="game-options">{game.options.map((option, index) => <button key={option} className={`game-option ${selection === index ? 'selected' : ''}`} onClick={() => { setSelection(index); setResult(null) }}><span>{String.fromCharCode(65 + index)}</span>{option}</button>)}</div>}

        {game.type === 'code' && <div className="code-challenge"><code>{game.before}</code><input aria-label="Línea de código" value={code} onChange={(event) => { setCode(event.target.value); setResult(null) }} placeholder="Escribe la línea que falta…" /><code>{game.after}</code><small>Pista: devuelve <b>numero × 2</b>.</small></div>}

        {game.type === 'order' && <div className="order-challenge"><div className="order-answer">{ordered.length ? ordered.map((piece, i) => <button key={piece} className="code-piece placed" onClick={() => { setOrdered((current) => current.filter((_, index) => index !== i)); setResult(null) }}>{piece} ×</button>) : <span>Tu consulta aparecerá aquí…</span>}</div><div className="order-pieces">{game.pieces.filter((piece) => !ordered.includes(piece)).map((piece) => <button className="code-piece" key={piece} onClick={() => { addPiece(piece); setResult(null) }}>{piece}</button>)}</div></div>}

        {result && <div className={`game-result ${result.ok ? 'success' : 'error'}`} role="status">{result.ok ? '✦' : '↻'} {result.text}{result.ok && <button className="btn primary" onClick={onClose}>Continuar</button>}</div>}
        {!result?.ok && <div className="game-actions"><button className="btn ghost" onClick={onClose}>Salir del reto</button><button className="btn primary" onClick={check} disabled={saving || (game.type === 'choice' && selection === null) || (game.type === 'code' && !code.trim()) || (game.type === 'order' && ordered.length !== game.answer.length)}>{saving ? 'Guardando…' : 'Comprobar respuesta →'}</button></div>}
      </section>
    </div>
  )
}
