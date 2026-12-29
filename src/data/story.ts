import type { StoryScene } from '../types/story'

// Original prototype scenes. Final licensed adaptation content can be added separately.
export const story: Record<string, StoryScene> = {
  opening: {
    id: 'opening', chapter: 0, chapterTitle: 'Пролог', speaker: 'Оповідач', narration: 'third-person',
    text: 'Місто прокидалося під холодним дощем. Після довгої відсутності Чжун Ву повернувся туди, де колись залишив частину себе. Цього разу він не збирався тікати від минулого.',
    choices: [
      { id: 'academy', label: 'Увійти до академії', next: 'academy', effect: { flag: 'entered_academy' } },
      { id: 'street', label: 'Оглянути порожню вулицю', next: 'street', effect: { flag: 'searched_street' } },
    ],
  },
  academy: {
    id: 'academy', chapter: 0, chapterTitle: 'Пролог', speaker: 'Незнайомець', character: 'unknown',
    text: '«Ти все-таки прийшов». Голос пролунав із темряви коридору. Незнайомець не зробив жодного руху, але Чжун Ву відчув: його давно чекали.',
    choices: [
      { id: 'ask', label: '«Хто ти такий?»', next: 'meeting', effect: { character: 'unknown', affection: 1, trust: 1 } },
      { id: 'silent', label: 'Зберігати мовчання', next: 'silence', effect: { character: 'unknown', trust: -1 } },
    ],
  },
  street: {
    id: 'street', chapter: 0, chapterTitle: 'Пролог', speaker: 'Оповідач', narration: 'first-person',
    text: 'На мокрому асфальті я помітив знак, вирізаний просто на металевій пластині. Він здавався знайомим. Надто знайомим, щоб бути випадковістю.',
    choices: [
      { id: 'investigate', label: 'Дослідити знак', next: 'meeting', effect: { flag: 'found_symbol', character: 'unknown', trust: 1 } },
      { id: 'leave', label: 'Не ризикувати й піти', next: 'silence', effect: { flag: 'avoided_symbol' } },
    ],
  },
  meeting: {
    id: 'meeting', chapter: 0, chapterTitle: 'Пролог', speaker: 'Незнайомець', character: 'unknown',
    text: '«Тоді доведеться почати з самого початку». Він простягнув руку, та не наблизився. Між вами залишався лише один крок — і безліч причин його не робити.',
    choices: [
      { id: 'accept', label: 'Прийняти його руку', next: 'promise', effect: { character: 'unknown', affection: 2, trust: 1, closeness: 1, flag: 'accepted_hand' } },
      { id: 'refuse', label: '«Спершу поясни, що відбувається»', next: 'promise', effect: { character: 'unknown', trust: 2, flag: 'demanded_answers' } },
    ],
  },
  silence: {
    id: 'silence', chapter: 0, chapterTitle: 'Пролог', speaker: 'Оповідач', narration: 'third-person',
    text: 'Мовчання не зупинило події. Воно лише змінило їхній напрямок. Коли Чжун Ву підняв погляд, незнайомець уже зник, залишивши після себе коротке повідомлення.',
    choices: [
      { id: 'read', label: 'Прочитати повідомлення', next: 'promise', effect: { flag: 'read_message' } },
      { id: 'ignore', label: 'Знищити записку', next: 'promise', effect: { flag: 'destroyed_message' } },
    ],
  },
  promise: {
    id: 'promise', chapter: 0, chapterTitle: 'Пролог', speaker: 'Чжун Ву', narration: 'first-person',
    text: 'Я ще не знав, ким стане ця людина для мене — союзником, ворогом чи кимось значно ближчим. Але одне було зрозуміло: назад дороги вже немає.',
    choices: [
      { id: 'begin', label: 'Продовжити історію', next: 'opening', effect: { flag: 'prologue_completed' } },
    ],
  },
}
