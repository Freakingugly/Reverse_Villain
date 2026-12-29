import type { StoryScene } from '../types/story'

// Самостійний оригінальний сюжет: власний світ, персонажі та події.
export const story: Record<string, StoryScene> = {
  opening: {
    id: 'opening', chapter: 1, chapterTitle: 'Розділ 1. Місто, яке забуло', speaker: 'Оповідач', narration: 'third-person',
    text: 'У місті Ейрін ніхто не вимовляв імені людини, яка колись зупинила війну, а потім зникла в полум’ї. Минуло сім років. У ніч, коли над дахами спалахнуло друге місяце, Каель повернувся — без спогадів про останній день свого життя й зі шрамом, якого раніше не було.',
    choices: [
      { id: 'gate', label: 'Піти до зачиненої брами старої академії', next: 'gate', effect: { flag: 'visited_academy' } },
      { id: 'market', label: 'Знайти відповіді на нічному ринку', next: 'market', effect: { flag: 'visited_market' } },
      { id: 'tower', label: 'Піднятися до покинутої дзвіниці', next: 'tower', effect: { flag: 'visited_tower' } },
    ],
  },
  gate: {
    id: 'gate', chapter: 1, chapterTitle: 'Розділ 1. Місто, яке забуло', speaker: 'Оповідач', narration: 'third-person',
    text: 'На брамі висів новий замок, але старий знак ордену був вирізаний під шаром фарби. Каель торкнувся металу. Шрам на його долоні відгукнувся різким теплом.',
    choices: [
      { id: 'knock', label: 'Постукати тричі — як колись навчали новобранців', next: 'mira_gate', effect: { flag: 'old_signal' } },
      { id: 'climb', label: 'Перелізти через стіну', next: 'mira_courtyard', effect: { flag: 'entered_secretly' } },
    ],
  },
  market: {
    id: 'market', chapter: 1, chapterTitle: 'Розділ 1. Місто, яке забуло', speaker: 'Оповідач', narration: 'first-person',
    text: 'На ринку продавали речі, яких не мало існувати: годинники без стрілок, листи з майбутніми датами, уламки чорного скла. Торговець побачив мій шрам і миттєво прибрав усмішку.',
    choices: [
      { id: 'ask_trader', label: 'Запитати торговця про шрам', next: 'trader', effect: { flag: 'questioned_trader' } },
      { id: 'buy_map', label: 'Купити стару карту міста', next: 'map', effect: { flag: 'has_map' } },
    ],
  },
  tower: {
    id: 'tower', chapter: 1, chapterTitle: 'Розділ 1. Місто, яке забуло', speaker: 'Каель', narration: 'first-person',
    text: 'Сходи дзвіниці скрипіли під ногами. На верхньому майданчику лежав розбитий дзвін, а поруч — свіжий слід від чобота. Я був не першим, хто прийшов сюди цієї ночі.',
    choices: [
      { id: 'follow', label: 'Прослідкувати за відбитком', next: 'rooftop', effect: { flag: 'followed_trace' } },
      { id: 'inspect_bell', label: 'Оглянути розбитий дзвін', next: 'bell', effect: { flag: 'inspected_bell' } },
    ],
  },
  mira_gate: {
    id: 'mira_gate', chapter: 1, chapterTitle: 'Розділ 1. Місто, яке забуло', speaker: 'Міра', character: 'mira',
    text: 'Брама відчинилася на долоню. За нею стояла дівчина в темному форменому плащі. «Цей сигнал знають лише ті, кого офіційно викреслили з історії. Хто ти?»',
    choices: [
      { id: 'tell_truth', label: '«Мене звати Каель. Я повернувся»', next: 'truth', effect: { character: 'mira', trust: 2 } },
      { id: 'hide_name', label: '«Людина, яка шукає відповіді»', next: 'doubt', effect: { character: 'mira', affection: 1, trust: -1 } },
    ],
  },
  mira_courtyard: {
    id: 'mira_courtyard', chapter: 1, chapterTitle: 'Розділ 1. Місто, яке забуло', speaker: 'Міра', character: 'mira',
    text: 'Ти приземлився у дворі й одразу почув клацання механізму. Дівчина з коротким сріблястим волоссям тримала спрямований на тебе артефакт. «Ще крок — і сигналізація розбудить усе місто».',
    choices: [
      { id: 'surrender', label: 'Підняти руки й пояснити, що шукаєш', next: 'truth', effect: { character: 'mira', trust: 1 } },
      { id: 'disarm', label: 'Спробувати вибити артефакт', next: 'fight', effect: { flag: 'first_clash', character: 'mira', trust: -2 } },
    ],
  },
  trader: {
    id: 'trader', chapter: 1, chapterTitle: 'Розділ 1. Місто, яке забуло', speaker: 'Торговець', character: 'trader',
    text: '«Цей знак з’являється на тих, хто пережив власну смерть», — прошепотів торговець. Він підсунув мені чорний жетон. «Якщо хочеш правду, знайди дівчину, що збирає чужі спогади».',
    choices: [
      { id: 'take_token', label: 'Взяти жетон і запитати її ім’я', next: 'truth', effect: { flag: 'black_token', character: 'trader', trust: 1 } },
      { id: 'refuse_token', label: 'Відмовитися від підозрілого подарунка', next: 'doubt', effect: { flag: 'refused_token' } },
    ],
  },
  map: {
    id: 'map', chapter: 1, chapterTitle: 'Розділ 1. Місто, яке забуло', speaker: 'Каель', narration: 'first-person',
    text: 'Карта була старішою за саме місто. На ній позначили підземний архів, якого немає на жодному сучасному плані. Біля входу хтось написав: «Не довіряй тому, хто пам’ятає тебе».',
    choices: [
      { id: 'archive', label: 'Вирушити до підземного архіву', next: 'truth', effect: { flag: 'archive_clue' } },
      { id: 'burn_map', label: 'Спалити карту й не ризикувати', next: 'doubt', effect: { flag: 'burned_map' } },
    ],
  },
  rooftop: {
    id: 'rooftop', chapter: 1, chapterTitle: 'Розділ 1. Місто, яке забуло', speaker: 'Незнайомка', character: 'mira',
    text: 'На сусідньому даху стояла незнайомка. Вона не тікала. «Ти запізнився на сім років», — сказала вона так, ніби чекала саме на тебе.',
    choices: [
      { id: 'approach', label: 'Підійти ближче й вислухати', next: 'truth', effect: { character: 'mira', trust: 1, closeness: 1 } },
      { id: 'keep_distance', label: 'Залишитися на місці', next: 'doubt', effect: { character: 'mira', trust: 1 } },
    ],
  },
  bell: {
    id: 'bell', chapter: 1, chapterTitle: 'Розділ 1. Місто, яке забуло', speaker: 'Оповідач', narration: 'third-person',
    text: 'Усередині дзвона був захований крихітний механізм. Коли Каель торкнувся його, повітря наповнив голос, якого не чув ніхто інший: «Ти вже робив цей вибір».',
    choices: [
      { id: 'answer_voice', label: 'Відповісти голосу', next: 'truth', effect: { flag: 'heard_echo' } },
      { id: 'break_mechanism', label: 'Розбити механізм', next: 'fight', effect: { flag: 'broke_relic' } },
    ],
  },
  truth: {
    id: 'truth', chapter: 1, chapterTitle: 'Розділ 1. Місто, яке забуло', speaker: 'Міра', character: 'mira',
    text: '«Ти не повернувся з мертвих, Каелю. Тебе повернули. І кожне твоє повернення забирає чиїсь спогади», — Міра поклала на стіл тонку скляну пластину. На ній проступав силует людини, яку Каель упізнав, хоча не міг пригадати звідки.',
    choices: [
      { id: 'trust_mira', label: 'Повірити Мірі й попросити допомоги', next: 'alliance', effect: { character: 'mira', affection: 2, trust: 2, closeness: 1, flag: 'mira_alliance' } },
      { id: 'demand_proof', label: 'Вимагати доказів перед союзом', next: 'investigation', effect: { character: 'mira', trust: 1, flag: 'mira_tested' } },
    ],
  },
  doubt: {
    id: 'doubt', chapter: 1, chapterTitle: 'Розділ 1. Місто, яке забуло', speaker: 'Каель', narration: 'first-person',
    text: 'Я відчував, що хтось веде мене до потрібної відповіді, але кожен крок залишав нове запитання. Міра зникла в провулку, та на землі залишився уламок її скляної пластини.',
    choices: [
      { id: 'pick_fragment', label: 'Підібрати уламок і піти за нею', next: 'investigation', effect: { flag: 'kept_fragment', character: 'mira', trust: 1 } },
      { id: 'walk_away', label: 'Залишити уламок і піти', next: 'lonely_end', effect: { flag: 'walked_away' } },
    ],
  },
  fight: {
    id: 'fight', chapter: 1, chapterTitle: 'Розділ 1. Місто, яке забуло', speaker: 'Оповідач', narration: 'third-person',
    text: 'З темряви вийшов вартовий із маскою без отворів для очей. Він не атакував одразу — лише повторив рух Каеля з точністю дзеркала. Це була не звичайна сутичка.',
    choices: [
      { id: 'analyze', label: 'Вивчити рухи супротивника', next: 'investigation', effect: { flag: 'analyzed_enemy' } },
      { id: 'strike', label: 'Атакувати першим', next: 'investigation', effect: { flag: 'struck_first' } },
      { id: 'talk', label: 'Спробувати зупинити бій словами', next: 'doubt', effect: { flag: 'chose_mercy' } },
    ],
  },
  investigation: {
    id: 'investigation', chapter: 1, chapterTitle: 'Розділ 1. Місто, яке забуло', speaker: 'Каель', narration: 'first-person',
    text: 'Я зібрав перші докази, але вони не складалися в цілісну картину. Міра запропонувала зустрітися біля старого мосту до світанку. Там, сказала вона, доведеться вирішити, чи можна довіряти одне одному.',
    choices: [
      { id: 'meet_mira', label: 'Прийти на зустріч', next: 'alliance', effect: { character: 'mira', trust: 1, closeness: 1, flag: 'kept_meeting' } },
      { id: 'avoid_meeting', label: 'Не приходити й діяти самостійно', next: 'lonely_end', effect: { flag: 'avoided_mira' } },
    ],
  },
  alliance: {
    id: 'alliance', chapter: 1, chapterTitle: 'Розділ 1. Місто, яке забуло', speaker: 'Оповідач', narration: 'third-person',
    text: 'На мосту Міра простягнула Каелю руку. За її спиною місто повільно втрачало кольори — ознака того, що хтось знову переписував минуле. Цього разу Каель міг не просто згадати правду, а змінити її ціну.',
    choices: [
      { id: 'chapter_two', label: 'Разом вирушити до джерела аномалії', next: 'chapter_two', effect: { flag: 'chapter_one_complete', saveCharacter: 'mira' } },
      { id: 'solo_path', label: 'Піти до джерела самому', next: 'chapter_two', effect: { flag: 'solo_path' } },
    ],
  },
  lonely_end: {
    id: 'lonely_end', chapter: 1, chapterTitle: 'Розділ 1. Місто, яке забуло', speaker: 'Каель', narration: 'first-person',
    text: 'Я залишився сам із уламками чужих спогадів. Можливо, так безпечніше. Але десь у місті хтось уже заплатив за мою обережність.',
    choices: [
      { id: 'continue_alone', label: 'Продовжити шлях наодинці', next: 'chapter_two', effect: { flag: 'chapter_one_complete', loseCharacter: 'mira' } },
      { id: 'turn_back', label: 'Повернутися й знайти Міру', next: 'investigation', effect: { flag: 'changed_mind' } },
    ],
  },
  chapter_two: {
    id: 'chapter_two', chapter: 2, chapterTitle: 'Розділ 2. Ціна пам’яті', speaker: 'Оповідач', narration: 'third-person',
    text: 'За міською брамою починалася територія, якої не було на картах. Каель знав: наступна відповідь наблизить його до правди — або забере останнє, що залишилося від нього самого. Далі історія розгалужуватиметься залежно від того, кому він довірився.',
    choices: [
      { id: 'continue', label: 'Розпочати наступний розділ', next: 'chapter_two', effect: { flag: 'chapter_two_unlocked' } },
    ],
  },
}
