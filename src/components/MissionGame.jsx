import { useMemo, useState } from 'react'

const challenge = (type, title, instruction, extra, success) => ({ type, title, instruction, ...extra, success })
const C = (title, instruction, options, answer, success) => challenge('choice', title, instruction, { options, answer }, success)
const O = (title, instruction, pieces, answer, success) => challenge('order', title, instruction, { pieces, answer }, success)
const M = (title, instruction, pairs, success) => challenge('match', title, instruction, { pairs }, success)
const T = (title, instruction, target, tiles, success) => challenge('tiles', title, instruction, { target, tiles }, success)
const K = (title, instruction, before, after, answer, hint, success) => challenge('code', title, instruction, { before, after, answer, hint }, success)

const GAMES = {
  'Introducción a la Programación': [
    C('Activa la consola', '¿Qué instrucción muestra un mensaje en la consola de JavaScript?', ['console.log("Hola")', 'print.console("Hola")', 'show("Hola")'], 0, '¡La consola respondió!'),
    M('Une los símbolos', 'Relaciona cada símbolo con su trabajo.', [['+', 'Sumar'], ['===', 'Comparar'], ['()', 'Ejecutar una función']], '¡Símbolos conectados! Ya reconoces operaciones básicas.'),
    T('Construye el mensaje', 'Toca las piezas en orden para mostrar Hola, mundo.', 'console.log("Hola, mundo");', ['console.log("Hola, mundo");', 'print("Hola, mundo");', 'console("Hola, mundo");'], '¡Código ejecutado! Ya puedes completar tu primera misión.'),
  ],
  'Variables y funciones': [
    C('Guarda el nombre', '¿Cuál es una forma válida de guardar el nombre "Luna" en JavaScript?', ['let nombre = "Luna";', 'variable nombre: Luna', 'nombre == "Luna"'], 0, '¡Variable creada!'),
    K('Repara el contador', 'Completa la función para devolver el doble del número recibido.', 'function doble(numero) {', '}', 'return numero * 2', 'Escribe return y multiplica numero por 2.', '¡El contador ya devuelve el doble!'),
    O('Ordena la función', 'Ordena las piezas para crear una función que salude.', ['return "Hola " + nombre;', 'function saludar(nombre) {', '}'], ['function saludar(nombre) {', 'return "Hola " + nombre;', '}'], '¡Función lista! Terminaste el taller de variables.'),
  ],
  'Bases de Datos con Supabase': [
    C('Encuentra la tabla', '¿Qué consulta SQL trae todos los perfiles de la tabla profiles?', ['SELECT * FROM profiles;', 'GET ALL profiles;', 'OPEN profiles;'], 0, '¡Perfiles encontrados!'),
    M('Relaciona Supabase', 'Une cada elemento con su función en una app.', [['Database', 'Guarda datos'], ['Auth', 'Gestiona sesiones'], ['Realtime', 'Escucha cambios']], '¡Servicios conectados! Ya tienes el mapa básico de Supabase.'),
    C('Elige acceso seguro', '¿Qué clave debe usar una app web en el navegador?', ['La clave anon/public con políticas RLS', 'La service_role', 'La contraseña de la base de datos'], 0, '¡Acceso seguro! La clave pública se protege con políticas RLS.'),
  ],
  'Consultas SQL': [
    O('Ordena la consulta', 'Ordena las piezas para listar las misiones con más XP primero.', ['ORDER BY xp DESC', 'SELECT *', 'FROM missions'], ['SELECT *', 'FROM missions', 'ORDER BY xp DESC'], '¡Consulta ordenada!'),
    C('Filtra misiones', '¿Qué cláusula muestra solo las filas que cumplen una condición?', ['WHERE', 'ORDER', 'TABLE'], 0, '¡Filtro aplicado!'),
    M('Empareja SQL', 'Relaciona cada palabra SQL con su acción.', [['SELECT', 'Elegir columnas'], ['FROM', 'Elegir tabla'], ['WHERE', 'Filtrar filas']], '¡Consulta completa! Dominas las piezas esenciales de SQL.'),
  ],
  'IA en tus proyectos': [
    C('Guía al asistente', '¿Qué instrucción ayuda más a una IA a sugerir proyectos?', ['Dame una idea.', 'Sugiere 3 proyectos para principiantes con JavaScript y explica cada uno en una frase.', 'Sorpréndeme.'], 1, '¡Buen contexto! La IA ya sabe qué resultado esperas.'),
    M('Arma un flujo IA', 'Relaciona cada etapa de una función con IA.', [['Entrada', 'La pregunta del usuario'], ['Modelo', 'Genera una respuesta'], ['Salida', 'Se muestra el resultado']], '¡Flujo conectado! Entrada, modelo y salida trabajan juntos.'),
    C('Cuida los datos', '¿Qué debes hacer antes de enviar datos personales a un servicio de IA?', ['Evitar compartirlos o anonimizar la información', 'Enviar todos los datos para mejor contexto', 'Publicar la clave API en el navegador'], 0, '¡Datos protegidos! Tu función de IA está lista para diseñarse.'),
  ],
  'Prompt Engineering': [
    C('El prompt perfecto', 'Quieres un resumen corto para estudiar. ¿Qué prompt es más claro?', ['Resume esto.', 'Actúa como tutor. Resume el texto en 3 viñetas sencillas para un principiante.', 'Hazlo más pequeño, rápido.'], 1, '¡Prompt afinado!'),
    T('Añade contexto', 'Elige el prompt que indica rol, tarea y formato.', 'Actúa como tutor y explica en 3 pasos cómo crear una variable.', ['Actúa como tutor y explica en 3 pasos cómo crear una variable.', 'Háblame de programación.', '¿Variable?'], '¡Contexto agregado! La petición ya es clara y fácil de evaluar.'),
    M('Empareja la receta', 'Relaciona cada parte del prompt.', [['Rol', 'Quién debe responder'], ['Tarea', 'Qué debe hacer'], ['Formato', 'Cómo entregar el resultado']], '¡Receta dominada! Ya puedes diseñar prompts más útiles.'),
  ],
}

const fallbackGame = [
  C('Desafío relámpago', '¿Qué hábito ayuda más a aprender una habilidad nueva?', ['Practicar con retos pequeños y constantes', 'Leer el título una vez', 'Evitar equivocarse'], 0, '¡Desafío superado!'),
  O('Prepara tu práctica', 'Ordena estas etapas para resolver un reto.', ['Revisar el resultado', 'Probar una solución', 'Entender el problema'], ['Entender el problema', 'Probar una solución', 'Revisar el resultado'], '¡Buen proceso!'),
  M('Última conexión', 'Relaciona aprendizaje y práctica.', [['Error', 'Pista para mejorar'], ['Práctica', 'Ayuda a recordar']], '¡Reto final superado!'),
]

export default function MissionGame({ mission, onClose, onComplete }) {
  const stages = useMemo(() => GAMES[mission.title] || fallbackGame, [mission.title])
  const [stageIndex, setStageIndex] = useState(0)
  const [selection, setSelection] = useState(null)
  const [ordered, setOrdered] = useState([])
  const [code, setCode] = useState('')
  const [matches, setMatches] = useState({})
  const [result, setResult] = useState(null)
  const [saving, setSaving] = useState(false)
  const stage = stages[stageIndex]
  const progress = Math.round((stageIndex / stages.length) * 100)

  const resetAnswer = () => { setSelection(null); setOrdered([]); setCode(''); setMatches({}); setResult(null) }
  const check = async () => {
    const passed = stage.type === 'choice'
      ? selection === stage.answer
      : stage.type === 'order'
        ? ordered.join('|') === stage.answer.join('|')
        : stage.type === 'code'
          ? code.trim().replace(/\s+/g, ' ') === stage.answer
          : stage.type === 'match'
            ? stage.pairs.every(([left, right]) => matches[left] === right)
            : selection === stage.target

    if (!passed) { setResult({ ok: false, text: 'Casi. Revisa tu respuesta y vuelve a probar.' }); return }
    if (stageIndex < stages.length - 1) {
      setResult({ ok: true, text: stage.success, next: true })
      return
    }
    setSaving(true)
    let response
    try { response = await onComplete(mission) } catch (error) { response = { ok: false, message: error.message } }
    setSaving(false)
    if (response?.ok === false) { setResult({ ok: false, text: response.message || 'No se pudo guardar el resultado. Inténtalo otra vez.' }); return }
    setResult({ ok: true, text: stage.success, complete: true })
  }

  const advance = () => { setStageIndex((index) => index + 1); resetAnswer() }
  const addPiece = (piece) => setOrdered((current) => current.includes(piece) ? current : [...current, piece])
  const canCheck = stage.type === 'choice' || stage.type === 'tiles' ? selection !== null
    : stage.type === 'order' ? ordered.length === stage.answer.length
      : stage.type === 'code' ? Boolean(code.trim())
        : Object.keys(matches).length === stage.pairs.length

  return (
    <div className="game-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="game-modal" role="dialog" aria-modal="true" aria-labelledby="game-title">
        <div className="game-top"><div><span className="game-kicker">MISIÓN · +{mission.xp} XP</span><h2 id="game-title">{mission.title}</h2></div><button className="game-close" onClick={onClose} aria-label="Cerrar">×</button></div>
        <div className="stage-progress"><div className="stage-meta"><span>Reto {stageIndex + 1} de {stages.length}</span><b>{progress}% completado</b></div><div className="stage-track"><span style={{ width: `${progress}%` }} /></div></div>
        <div className="stage-heading"><span className="stage-type">{({ choice: '⚡ DECISIÓN', code: '⌨ CÓDIGO', order: '🧩 ORDENA', match: '🔗 EMPAREJA', tiles: '🎮 ELIGE' })[stage.type]}</span><h3>{stage.title}</h3></div>
        <p className="game-instruction">{stage.instruction}</p>

        {(stage.type === 'choice' || stage.type === 'tiles') && <div className="game-options">{(stage.options || stage.tiles).map((option, index) => <button key={option} className={`game-option ${selection === (stage.type === 'choice' ? index : option) ? 'selected' : ''}`} onClick={() => { setSelection(stage.type === 'choice' ? index : option); setResult(null) }}><span>{String.fromCharCode(65 + index)}</span>{option}</button>)}</div>}

        {stage.type === 'code' && <div className="code-challenge"><code>{stage.before}</code><input aria-label="Línea de código" value={code} onChange={(event) => { setCode(event.target.value); setResult(null) }} placeholder="Escribe la línea que falta…" /><code>{stage.after}</code><small>💡 {stage.hint}</small></div>}

        {stage.type === 'order' && <div className="order-challenge"><div className="order-answer">{ordered.length ? ordered.map((piece, i) => <button key={piece} className="code-piece placed" onClick={() => { setOrdered((current) => current.filter((_, index) => index !== i)); setResult(null) }}>{piece} ×</button>) : <span>Toca las piezas para ordenarlas…</span>}</div><div className="order-pieces">{stage.pieces.filter((piece) => !ordered.includes(piece)).map((piece) => <button className="code-piece" key={piece} onClick={() => { addPiece(piece); setResult(null) }}>{piece}</button>)}</div></div>}

        {stage.type === 'match' && <div className="match-grid">{stage.pairs.map(([left, right]) => <div className="match-row" key={left}><b>{left}</b><select value={matches[left] || ''} onChange={(event) => { setMatches((current) => ({ ...current, [left]: event.target.value })); setResult(null) }} aria-label={`Relacionar ${left}`}><option value="">Elige una pareja…</option>{stage.pairs.map(([, option]) => <option key={option} value={option}>{option}</option>)}</select></div>)}</div>}

        {result && <div className={`game-result ${result.ok ? 'success' : 'error'}`} role="status">{result.ok ? '✦' : '↻'} {result.text}{result.next && <button className="btn primary" onClick={advance}>Siguiente reto →</button>}{result.complete && <button className="btn primary" onClick={onClose}>Misión completada · Continuar</button>}</div>}
        {!result?.ok && <div className="game-actions"><button className="btn ghost" onClick={onClose}>Salir del reto</button><button className="btn primary" onClick={check} disabled={saving || !canCheck}>{saving ? 'Guardando…' : stageIndex === stages.length - 1 ? 'Completar misión →' : 'Comprobar · Siguiente →'}</button></div>}
      </section>
    </div>
  )
}
