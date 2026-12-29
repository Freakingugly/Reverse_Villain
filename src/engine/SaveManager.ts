import type { StoryState } from '../types/story'
import { getScene } from './StoryEngine'

const SAVE_KEY = 'reverse-villain-save-v2'

export function saveGame(state: StoryState): void {
  localStorage.setItem(SAVE_KEY, JSON.stringify({ ...state, version: 2, savedAt: new Date().toISOString() }))
}

export function loadGame(): StoryState | null {
  const raw = localStorage.getItem(SAVE_KEY)
  if (!raw) return null
  try {
    const data = JSON.parse(raw) as Partial<StoryState> & { version?: number }
    if (data.version !== 2 || typeof data.sceneId !== 'string') return null
    getScene(data.sceneId)
    return {
      sceneId: data.sceneId,
      history: Array.isArray(data.history) ? data.history : [],
      flags: Array.isArray(data.flags) ? data.flags : [],
      relationships: data.relationships && typeof data.relationships === 'object' ? data.relationships : {},
      savedCharacters: Array.isArray(data.savedCharacters) ? data.savedCharacters : [],
      lostCharacters: Array.isArray(data.lostCharacters) ? data.lostCharacters : [],
    }
  } catch {
    return null
  }
}

export function deleteSave(): void {
  localStorage.removeItem(SAVE_KEY)
}
