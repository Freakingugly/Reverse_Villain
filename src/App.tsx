import { useEffect, useState } from 'react'

type Choice = { label: string; next: string; flag?: string }
type Scene = { speaker: string; text: string; choices: Choice[] }

const story: Record<string, Scene> = {
  opening: { speaker: 'Оповідач', text: 'Місто прокидалося під холодним дощем. Ти повернувся сюди не заради спокою — минуле знову знайшло тебе.', choices: [{ label: 'Увійти до академії', next: 'academy', flag: 'entered_academy' }, { label: 'Оглянути порожню вулицю', next: 'street', flag: 'searched_street' }] },
  academy: { speaker: 'Незнайомець', text: '«Ти запізнився», — промовив голос із темряви. Незнайомець уважно стежив за кожним твоїм рухом.', choices: [{ label: 'Запитати, хто він', next: 'meeting' }, { label: 'Зберігати мовчання', next: 'silence' }] },
  street: { speaker: 'Оповідач', text: 'На мокрому асфальті виднівся дивний знак. Хтось залишив його зовсім недавно.', choices: [{ label: 'Дослідити знак', next: 'meeting' }, { label: 'Не ризикувати', next: 'silence' }] },
  meeting: { speaker: 'Незнайомець', text: '«Тоді доведеться почати з самого початку». Його слова звучали як попередження — або запрошення.', choices: [{ label: 'Повернутися до прологу', next: 'opening' }] },
  silence: { speaker: 'Оповідач', text: 'Мовчання іноді говорить більше за слова. Але цього разу воно лише відклало неминучу зустріч.', choices: [{ label: 'Повернутися до прологу', next: 'opening' }] },
}
const SAVE_KEY = 'reverse-villain-save-v1'

export default function App() {
  const [sceneId, setSceneId] = useState('opening')
  const [history, setHistory] = useState<string[]>([])
  const [flags, setFlags] = useState<string[]>([])
  const [menuOpen, setMenuOpen] = useState(false)
  const scene = story[sceneId]

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SAVE_KEY)
      if (!raw) return
      const data = JSON.parse(raw) as { sceneId?: string; history?: string[]; flags?: string[] }
      if (data.sceneId && story[data.sceneId]) setSceneId(data.sceneId)
      if (Array.isArray(data.history)) setHistory(data.history)
      if (Array.isArray(data.flags)) setFlags(data.flags)
    } catch { localStorage.removeItem(SAVE_KEY) }
  }, [])

  const save = () => {
    localStorage.setItem(SAVE_KEY, JSON.stringify({ sceneId, history, flags }))
    window.alert('Прогрес збережено на цьому пристрої.')
  }
  const choose = (choice: Choice) => {
    setHistory(old => [...old, sceneId])
    if (choice.flag) setFlags(old => [...new Set([...old, choice.flag!])])
    setSceneId(choice.next)
  }
  const restart = () => {
    if (!window.confirm('Почати історію спочатку?')) return
    localStorage.removeItem(SAVE_KEY); setSceneId('opening'); setHistory([]); setFlags([])
  }

  return <main className="app-shell">
    <header className="topbar"><a className="brand" href="./">RV<span>·</span></a><div className="top-actions"><button className="quiet-button" onClick={save}>Зберегти</button><button className="menu-button" onClick={() => setMenuOpen(v => !v)} aria-expanded={menuOpen}>☰</button></div></header>
    {menuOpen && <nav className="menu-panel"><button onClick={save}>Зберегти прогрес</button><button onClick={() => window.alert(history.length ? history.map(id => story[id].text).join('\n\n') : 'Історія поки порожня.')}>Історія діалогів</button><button onClick={restart}>Почати спочатку</button></nav>}
    <section className="hero"><div className="eyebrow">INTERACTIVE VISUAL NOVEL</div><h1>REVERSE<br/><em>VILLAIN</em></h1><p className="tagline">Доля не написана наперед.</p></section>
    <section className="story-card" aria-live="polite"><div className="scene-meta"><span>ПРОЛОГ</span><span>СЦЕНА {history.length + 1}</span></div><div className="portrait-placeholder" aria-hidden="true"><span>✦</span></div><div className="dialogue"><div className="speaker">{scene.speaker}</div><p>{scene.text}</p></div><div className="choices">{scene.choices.map(choice => <button className="choice-button" key={choice.label} onClick={() => choose(choice)}><span>{choice.label}</span><b>↗</b></button>)}</div></section>
    <footer className="bottom-info"><span>ТВОЇ РІШЕННЯ ФОРМУЮТЬ ІСТОРІЮ</span><span>ПРАПОРЦІ: {flags.length}</span></footer>
  </main>
}
