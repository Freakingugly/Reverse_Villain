import { useEffect, useState } from 'react'
import { createInitialState, getAvailableChoices, getScene, makeChoice, recordCurrentScene } from './engine/StoryEngine'
import { deleteSave, loadGame, saveGame } from './engine/SaveManager'
import type { StoryChoice, StoryState } from './types/story'
import Battle from './components/Battle'

const characterNames: Record<string, string> = { mira: 'Міра', trader: 'Торговець' }
const sceneBackgrounds: Record<string, string> = {
  opening: './images/backgrounds/eirin-night.svg', gate: './images/backgrounds/academy-ruins.svg',
  market: './images/backgrounds/underground-market.svg', tower: './images/backgrounds/bell-tower.svg',
  mira_gate: './images/backgrounds/academy-ruins.svg', mira_courtyard: './images/backgrounds/academy-ruins.svg',
  trader: './images/backgrounds/underground-market.svg', map: './images/backgrounds/academy-archive.svg',
  rooftop: './images/backgrounds/eirin-night.svg', bell: './images/backgrounds/bell-tower.svg',
  truth: './images/backgrounds/academy-archive.svg', doubt: './images/backgrounds/eirin-night.svg',
  fight: './images/backgrounds/academy-ruins.svg', investigation: './images/backgrounds/academy-archive.svg',
  alliance: './images/backgrounds/eirin-night.svg', lonely_end: './images/backgrounds/eirin-night.svg',
  chapter_two: './images/backgrounds/academy-archive.svg', chapter_two_archive: './images/backgrounds/academy-archive.svg',
  chapter_two_ruins: './images/backgrounds/academy-ruins.svg', chapter_three: './images/backgrounds/academy-ruins.svg',
  chapter_four: './images/backgrounds/academy-archive.svg', chapter_four_confession: './images/backgrounds/bell-tower.svg',
  chapter_five: './images/backgrounds/academy-ruins.svg', chapter_five_reveal: './images/backgrounds/academy-hall.svg',
  chapter_six: './images/backgrounds/underground-market.svg', chapter_six_council: './images/backgrounds/debt-vault.svg',
  chapter_six_child: './images/backgrounds/underground-market.svg', chapter_seven: './images/backgrounds/debt-vault.svg',
  chapter_eight: './images/backgrounds/academy-ruins.svg', chapter_eight_memory: './images/backgrounds/academy-archive.svg',
  chapter_nine: './images/backgrounds/debt-vault.svg', chapter_ten: './images/backgrounds/echo-realm.svg',
  chapter_eleven: './images/backgrounds/echo-realm.svg',
  after_mira_ending: './images/backgrounds/eirin-dawn.svg', after_free_ending: './images/backgrounds/eirin-dawn.svg',
  chapter_twenty_two: './images/backgrounds/echo-realm.svg', chapter_twenty_three: './images/backgrounds/echo-realm.svg',
  chapter_twenty_four: './images/backgrounds/eirin-core.svg', chapter_twenty_five: './images/backgrounds/eirin-dawn.svg',
}
const characterPortraits: Record<string, string> = { mira: './images/characters/mira-main.webp', trader: './images/characters/trader.svg', kael: './images/characters/kael-main.webp' }
const scenePortraits: Record<string, string> = {
  mira_gate: './images/characters/mira-main.webp',
  mira_courtyard: './images/characters/mira-main.webp',
  rooftop: './images/characters/mira-main.webp',
  truth: './images/characters/mira-main.webp',
  chapter_four: './images/characters/mira-main.webp',
  chapter_four_confession: './images/characters/mira-main.webp',
  chapter_eight_memory: './images/characters/mira-main.webp',
  chapter_nineteen: './images/characters/mira-main.webp',
  ending_mira: './images/characters/mira-main.webp',
  route_academy_12: './images/characters/mira-main.webp',
  chapter_fifteen_convergence: './images/characters/kael-main.webp',
  chapter_seventeen: './images/characters/kael-main.webp',
  ending_free: './images/characters/kael-main.webp',
}

export default function App() {
  const [state, setState] = useState<StoryState>(() => recordCurrentScene(createInitialState()))
  const [menuOpen, setMenuOpen] = useState(false)
  const [ready, setReady] = useState(false)
  const [battleMode, setBattleMode] = useState<'classic' | 'match3' | null>(null)
  const scene = getScene(state.sceneId)
  const choices = getAvailableChoices(scene, state)

  useEffect(() => { setBattleMode(null) }, [scene.id])

  useEffect(() => {
    const saved = loadGame()
    if (saved) setState(recordCurrentScene(saved))
    setReady(true)
  }, [])

  const save = () => {
    saveGame(state)
    window.alert('Прогрес збережено на цьому пристрої.')
  }

  const choose = (choice: StoryChoice) => {
    setState(previous => recordCurrentScene(makeChoice(recordCurrentScene(previous), choice)))
  }

  const restart = () => {
    if (!window.confirm('Почати історію спочатку? Поточне збереження буде видалено.')) return
    deleteSave()
    setState(recordCurrentScene(createInitialState()))
    setMenuOpen(false)
  }

  const showHistory = () => {
    const transcript = state.history.map(entry => `${entry.speaker}: ${entry.text}`).join('\n\n')
    window.alert(transcript || 'Історія поки порожня.')
  }

  return <main className="app-shell">
    <header className="topbar">
      <a className="brand" href="./">AFTER<span>·</span>FATE</a>
      <div className="top-actions">
        <button className="quiet-button" onClick={save} disabled={!ready}>Зберегти</button>
        <button className="menu-button" onClick={() => setMenuOpen(value => !value)} aria-expanded={menuOpen} aria-label="Відкрити меню">☰</button>
      </div>
    </header>
    {menuOpen && <nav className="menu-panel">
      <button onClick={save}>Зберегти прогрес</button>
      <button onClick={showHistory}>Історія діалогів</button>
      <button onClick={restart}>Почати спочатку</button>
    </nav>}
    <section className="hero"><img className="hero-backdrop" src="./images/backgrounds/eirin-night.svg" alt="" />
      <div className="eyebrow">AN ORIGINAL INTERACTIVE VISUAL NOVEL</div>
      <h1>ПІСЛЯ<br/><em>ПЕРЕРОДЖЕННЯ</em></h1>
      <p className="tagline">Кожне повернення має свою ціну.</p>
    </section>
    <section className="story-card" aria-live="polite">
      <div className="scene-meta"><span>{scene.chapterTitle.toLocaleUpperCase('uk-UA')}</span><span>СЦЕНА {state.history.length}</span></div>
      <div className={`portrait-placeholder scene-${scene.id}`} aria-hidden="true" style={{ backgroundImage: `linear-gradient(0deg, #10182799, #10182722), url("${(scene.background ?? sceneBackgrounds[scene.id] ?? "/images/backgrounds/eirin-night.svg").replace("./", "/")}")` }}><img src={scenePortraits[scene.id] ?? characterPortraits[scene.character ?? 'kael'] ?? characterPortraits.kael} alt="" /><div className="portrait-shade" /></div>
      <div className="dialogue">
        <div className="speaker">{scene.speaker}</div>
        {scene.narration && <div className="narration-tag">{scene.narration === 'first-person' ? 'ВНУТРІШНІЙ МОНОЛОГ' : 'ОПОВІДЬ'}</div>}
        <p>{scene.text}</p>
      </div>
      {scene.battle && battleMode === null && <div className="battle-methods">
        <div className="battle-method-title">ОБЕРИ СПОСІБ БОЮ</div>
        <button className="choice-button" onClick={() => setBattleMode('match3')}><span>✦ Тактична головоломка «Три в ряд»</span><b>↗</b></button>
        <button className="choice-button" onClick={() => setBattleMode('classic')}><span>⚔️ Класичний тактичний бій</span><b>↗</b></button>
      </div>}
      {scene.battle && battleMode !== null && <Battle mode={battleMode} enemyName="Вартовий порожнечі" enemyImage="/images/characters/void-warden.svg" enemyDescription="Маска без обличчя, що копіює рухи Каеля." onComplete={(result) => {
        const continueChoice = choices[result === 'win' ? 0 : Math.min(1, choices.length - 1)]
        if (continueChoice) choose(continueChoice)
      }} />}
      {!scene.battle && <div className="choices">
        {choices.map(choice => <button className="choice-button" key={choice.id} onClick={() => choose(choice)}>
          <span>{choice.label}</span><b>↗</b>
        </button>)}
      </div>}
    </section>
    <section className="status-panel">
      <div className="status-heading">ЗВ’ЯЗКИ ТА НАСЛІДКИ</div>
      {Object.keys(state.relationships).length === 0
        ? <p className="status-empty">Твої стосунки з персонажами ще тільки формуються.</p>
        : Object.entries(state.relationships).map(([id, values]) => <div className="relationship" key={id}>
          <strong>{characterNames[id] ?? id}</strong>
          <span>Прихильність {values.affection} · Довіра {values.trust} · Близькість {values.closeness}</span>
        </div>)}
      <div className="fate-line">Збережені: {state.savedCharacters.length ? state.savedCharacters.map(id => characterNames[id] ?? id).join(', ') : 'поки ні'} · Втрачені: {state.lostCharacters.length ? state.lostCharacters.map(id => characterNames[id] ?? id).join(', ') : 'поки ні'}</div>
    </section>
    <footer className="bottom-info">
      <span>ТВОЇ РІШЕННЯ ФОРМУЮТЬ ІСТОРІЮ</span>
      <span>ПРАПОРЦІ: {state.flags.length} · ЗВ’ЯЗКИ: {Object.keys(state.relationships).length}</span>
    </footer>
  </main>
}
