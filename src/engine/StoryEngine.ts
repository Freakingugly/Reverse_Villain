import type { ChoiceEffect, StoryChoice, StoryScene, StoryState } from '../types/story'
import { story } from '../data/story'

export const createInitialState = (): StoryState => ({
  sceneId: 'opening',
  history: [],
  flags: [],
  relationships: {},
  savedCharacters: [],
  lostCharacters: [],
})

export function getScene(sceneId: string): StoryScene {
  const scene = story[sceneId]
  if (!scene) throw new Error(`Unknown story scene: ${sceneId}`)
  return scene
}

export function getAvailableChoices(scene: StoryScene, state: StoryState): StoryChoice[] {
  return scene.choices.filter(choice => !choice.requiresFlag || state.flags.includes(choice.requiresFlag))
}

function applyEffect(state: StoryState, effect?: ChoiceEffect): StoryState {
  if (!effect) return state
  const next = { ...state, flags: [...state.flags], relationships: { ...state.relationships },
    savedCharacters: [...state.savedCharacters], lostCharacters: [...state.lostCharacters] }
  if (effect.flag && !next.flags.includes(effect.flag)) next.flags.push(effect.flag)
  if (effect.character) {
    const previous = next.relationships[effect.character] ?? { affection: 0, trust: 0, closeness: 0 }
    next.relationships[effect.character] = {
      affection: previous.affection + (effect.affection ?? 0),
      trust: previous.trust + (effect.trust ?? 0),
      closeness: previous.closeness + (effect.closeness ?? 0),
    }
  }
  if (effect.saveCharacter && !next.savedCharacters.includes(effect.saveCharacter)) next.savedCharacters.push(effect.saveCharacter)
  if (effect.loseCharacter && !next.lostCharacters.includes(effect.loseCharacter)) next.lostCharacters.push(effect.loseCharacter)
  return next
}

export function makeChoice(state: StoryState, choice: StoryChoice): StoryState {
  const current = getScene(state.sceneId)
  if (!getAvailableChoices(current, state).some(item => item.id === choice.id)) {
    throw new Error('Choice is not available in the current scene')
  }
  return { ...applyEffect(state, choice.effect), sceneId: choice.next }
}

export function recordCurrentScene(state: StoryState): StoryState {
  const scene = getScene(state.sceneId)
  const last = state.history[state.history.length - 1]
  if (last?.sceneId === scene.id) return state
  return { ...state, history: [...state.history, { sceneId: scene.id, speaker: scene.speaker, text: scene.text }] }
}
