export type CharacterId = 'mira' | 'trader'

export interface Relationship {
  affection: number
  trust: number
  closeness: number
}

export interface StoryState {
  sceneId: string
  history: DialogueEntry[]
  flags: string[]
  relationships: Record<string, Relationship>
  savedCharacters: string[]
  lostCharacters: string[]
}

export interface DialogueEntry {
  sceneId: string
  speaker: string
  text: string
}

export interface ChoiceEffect {
  flag?: string
  character?: string
  affection?: number
  trust?: number
  closeness?: number
  saveCharacter?: string
  loseCharacter?: string
}

export interface StoryChoice {
  id: string
  label: string
  next: string
  effect?: ChoiceEffect
  requiresFlag?: string
}

export interface StoryScene {
  id: string
  chapter: number
  chapterTitle: string
  speaker: string
  text: string
  narration?: 'first-person' | 'third-person'
  character?: CharacterId
  choices: StoryChoice[]
  battle?: boolean
  background?: string
}
