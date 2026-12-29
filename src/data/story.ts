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
    id: 'fight', battle: true, chapter: 1, chapterTitle: 'Розділ 1. Місто, яке забуло', speaker: 'Оповідач', narration: 'third-person',
    text: 'З темряви вийшов вартовий із маскою без отворів для очей. Він не атакував одразу — лише повторив рух Каеля з точністю дзеркала. Це була не звичайна сутичка.',
    choices: [
      { id: 'analyze', label: 'Вивчити ритм і слабкі місця супротивника', next: 'investigation', effect: { flag: 'analyzed_enemy', character: 'mira', trust: 1 } },
      { id: 'defend', label: 'Зайняти оборонну позицію', next: 'investigation', effect: { flag: 'defended_first_clash' } },
      { id: 'strike', label: 'Атакувати першим', next: 'investigation', effect: { flag: 'struck_first', character: 'mira', trust: -1 } },
      { id: 'special', label: 'Використати забуту особливу техніку', next: 'investigation', effect: { flag: 'awakened_technique' } },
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
      { id: 'archive_path', label: 'Дослідити підземний архів', next: 'chapter_two_archive', effect: { flag: 'ch2_archive_path' } },
      { id: 'ruins_path', label: 'Піти коротшим шляхом крізь руїни', next: 'chapter_two_ruins', effect: { flag: 'ch2_ruins_path' } },
    ],
  },

  chapter_two_archive: {
    id: 'chapter_two_archive', chapter: 2, chapterTitle: 'Розділ 2. Ціна пам’яті', speaker: 'Каель', narration: 'first-person',
    text: 'Архів був наповнений скляними капсулами. У кожній зберігався чийсь спогад — перший поцілунок, остання розмова, обіцянка, яку ніхто не виконав. Я знайшов капсулу зі своїм ім’ям. Усередині була Міра, але вона виглядала так, ніби знала мене все життя.',
    choices: [
      { id: 'open_memory', label: 'Відкрити капсулу й побачити спогад', next: 'chapter_three', effect: { flag: 'saw_mira_memory', character: 'mira', closeness: 2 } },
      { id: 'leave_memory', label: 'Не торкатися чужої пам’яті', next: 'chapter_three', effect: { flag: 'respected_memory', character: 'mira', trust: 1 } },
    ],
  },
  chapter_two_ruins: {
    id: 'chapter_two_ruins', battle: true, chapter: 2, chapterTitle: 'Розділ 2. Ціна пам’яті', speaker: 'Оповідач', narration: 'third-person',
    text: 'У руїнах на Каеля чекала істота з порожнім обличчям. Вона заговорила голосом людини, яку він колись любив: «Ти знову обереш не того». Міра стала між ними, хоча її руки тремтіли.',
    choices: [
      { id: 'protect_mira', label: 'Захистити Міру й прийняти удар на себе', next: 'chapter_three', effect: { flag: 'protected_mira', character: 'mira', affection: 1, trust: 2, saveCharacter: 'mira' } },
      { id: 'retreat', label: 'Відступити й не розкривати своїх сил', next: 'chapter_three', effect: { flag: 'retreated_from_ruins', character: 'mira', trust: -1 } },
    ],
  },
  chapter_three: {
    id: 'chapter_three', battle: true, chapter: 3, chapterTitle: 'Розділ 3. Дзеркало намірів', speaker: 'Оповідач', narration: 'third-person',
    text: 'Коли світанок торкнувся руїн, Каель побачив на власній руці новий знак. Із туману вийшли троє мисливців у масках — їм потрібен був знак на його долоні. Перший кинувся на Міру, другий перекрив шлях до мосту, а третій почав формулу, що глушила магію. Полювання почалося.',
    choices: [
      { id: 'chapter_three_protect', label: 'Прикрити Міру й прорватися крізь мисливців', next: 'chapter_four', effect: { flag: 'protected_mira_from_hunters', character: 'mira', trust: 2, affection: 1 } },
      { id: 'chapter_three_break_seal', label: 'Зламати магічну печать і ризикнути силою', next: 'chapter_four', effect: { flag: 'broke_hunters_seal' } },
    ],
  },

  chapter_four: {
    id: 'chapter_four', chapter: 4, chapterTitle: 'Розділ 4. Ім’я без обличчя', speaker: 'Міра', character: 'mira',
    text: '«Є ще одна річ, яку я приховувала», — Міра зняла рукавичку. На її зап’ясті був такий самий знак, як у Каеля. «Я теж поверталася. Просто пам’ятаю кожне своє життя». Вона вперше відвела погляд.',
    choices: [
      { id: 'ask_about_lives', label: 'Попросити розповісти про її попередні життя', next: 'chapter_four_confession', effect: { character: 'mira', trust: 2, closeness: 1, flag: 'asked_miras_past' } },
      { id: 'give_space', label: 'Не тиснути й дати їй час', next: 'chapter_four_confession', effect: { character: 'mira', affection: 1, trust: 1, flag: 'gave_mira_space' } },
    ],
  },
  chapter_four_confession: {
    id: 'chapter_four_confession', chapter: 4, chapterTitle: 'Розділ 4. Ім’я без обличчя', speaker: 'Каель', narration: 'first-person',
    text: 'Я хотів поставити ще десятки запитань, але зрозумів: якщо ми хочемо дістатися правди, доведеться навчитися довіряти одне одному. Десь далеко пролунав дзвін — той самий звук, який я чув перед смертю.',
    choices: [
      { id: 'follow_bell', label: 'Іти на звук дзвону разом із Мірою', next: 'chapter_five', effect: { character: 'mira', trust: 1, closeness: 1, flag: 'followed_bell_together' } },
      { id: 'split_up', label: 'Розділитися, щоб швидше знайти джерело', next: 'chapter_five', effect: { flag: 'split_from_mira' } },
    ],
  },
  chapter_five: {
    id: 'chapter_five', chapter: 5, chapterTitle: 'Розділ 5. Той, хто пам’ятає', speaker: 'Оповідач', narration: 'third-person',
    text: 'На порозі покинутого храму стояв чоловік, чиє обличчя Каель бачив у власних уривчастих снах. Незнайомець назвав його справжнє ім’я — те, якого не було навіть у спогадах самого Каеля. Перша частина таємниці нарешті мала свідка.',
    choices: [
      { id: 'confront_stranger', label: 'Вимагати від незнайомця пояснень', next: 'chapter_five_reveal', effect: { flag: 'confronted_memory_keeper' } },
      { id: 'listen_stranger', label: 'Дозволити йому розповісти свою версію', next: 'chapter_five_reveal', effect: { character: 'mira', trust: 1, flag: 'heard_memory_keeper' } },
    ],
  },
  chapter_five_reveal: {
    id: 'chapter_five_reveal', chapter: 5, chapterTitle: 'Розділ 5. Той, хто пам’ятає', speaker: 'Незнайомець',
    text: '«Ти не був героєм тієї війни, Каелю. Ти був її останньою зброєю». За спиною незнайомця розчинилися двері храму. За ними чекали відповіді — і перша справжня ціна повернення.',
    choices: [
      { id: 'act_one_end', label: 'Увійти до храму й завершити перший акт', next: 'chapter_six', effect: { flag: 'act_one_complete' } },
    ],
  },

  chapter_six: {
    id: 'chapter_six', chapter: 6, chapterTitle: 'Розділ 6. Місто під містом', speaker: 'Оповідач', narration: 'third-person',
    text: 'Під храмом відкрився спуск до міста, побудованого під самим Ейріном. Тут жили ті, кого офіційна історія оголосила зниклими. На стінах мерехтіли імена людей, яких Каель ще не зустрічав, але чия доля вже була вплетена в його повернення.',
    choices: [
      { id: 'seek_council', label: 'Знайти підземну раду й попросити аудієнції', next: 'chapter_six_council', effect: { flag: 'sought_underground_council' } },
      { id: 'follow_child', label: 'Піти за дитиною, яка назвала тебе старим другом', next: 'chapter_six_child', effect: { flag: 'followed_memory_child' } },
    ],
  },
  chapter_six_council: {
    id: 'chapter_six_council', chapter: 6, chapterTitle: 'Розділ 6. Місто під містом', speaker: 'Голова ради',
    text: '«Ми не боїмося твоєї сили, Каелю. Ми боїмося того, хто навчив тебе повертатися». Рада запропонувала угоду: одна відповідь за одну послугу. Міра тихо попросила не погоджуватися поспіхом.',
    choices: [
      { id: 'accept_bargain', label: 'Прийняти угоду ради', next: 'chapter_seven', effect: { flag: 'accepted_council_bargain' } },
      { id: 'refuse_bargain', label: 'Відмовитися й шукати інший шлях', next: 'chapter_seven', effect: { flag: 'refused_council_bargain', character: 'mira', trust: 1 } },
    ],
  },
  chapter_six_child: {
    id: 'chapter_six_child', chapter: 6, chapterTitle: 'Розділ 6. Місто під містом', speaker: 'Дитина',
    text: 'Дитина простягнула Каелю паперовий журавлик. Усередині був записаний короткий рядок: «Не дозволяй Мірі згадати сьому смерть». Коли Каель підвів очі, дитина вже зникла.',
    choices: [
      { id: 'show_note', label: 'Показати записку Мірі', next: 'chapter_seven', effect: { flag: 'shared_seventh_death_note', character: 'mira', trust: 2 } },
      { id: 'hide_note', label: 'Приховати записку до слушного моменту', next: 'chapter_seven', effect: { flag: 'hid_seventh_death_note' } },
    ],
  },
  chapter_seven: {
    id: 'chapter_seven', chapter: 7, chapterTitle: 'Розділ 7. Борги душі', speaker: 'Оповідач', narration: 'third-person',
    text: 'У підземному місті кожен мав борг, який не можна було сплатити грошима. Одні віддавали роки життя, інші — спогади, а дехто продавав можливість бути впізнаним близькими. Каель отримав перший рахунок за власне повернення.',
    choices: [
      { id: 'continue_debt', label: 'Дізнатися, хто виставив рахунок', next: 'chapter_eight', effect: { flag: 'chapter_seven_unlocked' } },
    ],
  },

  chapter_eight: {
    id: 'chapter_eight', chapter: 8, chapterTitle: 'Розділ 8. Сліди попелу', speaker: 'Каель', narration: 'first-person',
    text: 'Рахунок привів мене до кварталу, де будинки були вкриті сірим попелом, хоча пожежі тут не було вже десятиліттями. На кожних дверях я бачив знайомий знак. Міра знайшла серед попелу срібний ґудзик зі своєї старої форми.',
    choices: [
      { id: 'investigate_button', label: 'Запитати Міру, звідки в неї ця форма', next: 'chapter_eight_memory', effect: { character: 'mira', trust: 1, flag: 'asked_about_uniform' } },
      { id: 'inspect_ash', label: 'Дослідити попіл і знайти джерело слідів', next: 'chapter_eight_memory', effect: { flag: 'tracked_ash_source' } },
    ],
  },
  chapter_eight_memory: {
    id: 'chapter_eight_memory', chapter: 8, chapterTitle: 'Розділ 8. Сліди попелу', speaker: 'Міра', character: 'mira',
    text: '«Це форма з академії, якої більше не існує. Я носила її в житті, про яке ти не пам’ятаєш». Вона стиснула ґудзик у долоні. «Якщо ми підемо далі, доведеться побачити, ким ми були одне для одного до першої смерті».',
    choices: [
      { id: 'promise_together', label: 'Пообіцяти пройти це разом', next: 'chapter_nine', effect: { character: 'mira', affection: 1, trust: 2, closeness: 1, flag: 'promised_mira' } },
      { id: 'ask_for_truth', label: 'Попросити її розповісти все зараз', next: 'chapter_nine', effect: { character: 'mira', trust: -1, flag: 'demanded_miras_truth' } },
    ],
  },
  chapter_nine: {
    id: 'chapter_nine', battle: true, chapter: 9, chapterTitle: 'Розділ 9. Чужа обіцянка', speaker: 'Оповідач', narration: 'third-person', background: './images/backgrounds/debt-vault.svg',
    text: 'У глибині кварталу на них чекала людина, яка знала обіцянку, дану Каелем у попередньому житті. Коли Каель попросив назвати джерело, незнайомець розірвав власну шкіру — під нею виявилася маска з чорного скла. Зі стін піднялися тіні боржників. «Обіцянка належить мені. А ти — її застава».',
    choices: [
      { id: 'face_witness', label: 'Відбити атаку й узяти незнайомця живим', next: 'chapter_ten', effect: { flag: 'captured_memory_keeper' } },
      { id: 'protect_secret', label: 'Знищити маску, навіть якщо зникне частина спогадів', next: 'chapter_ten', effect: { character: 'mira', trust: 1, flag: 'destroyed_memory_mask' } },
    ],
  },

  chapter_ten: {
    id: 'chapter_ten', chapter: 10, chapterTitle: 'Розділ 10. Підміна', speaker: 'Незнайомець',
    text: '«Ви шукаєте того, хто переписує пам’ять, але не помітили, що одна людина поруч із вами вже давно не та, ким здається». Незнайомець поклав на стіл два однакові портрети Міри. На одному її очі були сріблясті, на іншому — майже чорні.',
    choices: [
      { id: 'compare_portraits', label: 'Уважно порівняти обидва портрети', next: 'chapter_eleven', effect: { flag: 'noticed_portrait_difference' } },
      { id: 'ask_mira', label: 'Запитати Міру, який портрет справжній', next: 'chapter_eleven', effect: { character: 'mira', trust: 1, flag: 'asked_mira_directly' } },
    ],
  },
  chapter_eleven: {
    id: 'chapter_eleven', chapter: 11, chapterTitle: 'Розділ 11. Сім версій смерті', speaker: 'Оповідач', narration: 'third-person',
    text: 'Два портрети почали змінюватися, доки не стали одним. Каель побачив на полотні власне обличчя — і сім різних шрамів. Кожен відповідав одній версії його смерті. Тепер починалася частина історії, де навіть правда могла бути пасткою.',
    choices: [
      { id: 'academy_route', label: 'Відкрити спогад про академію та зраду ордену', next: 'route_academy_12', requiresFlag: 'visited_academy', effect: { flag: 'route_academy' } },
      { id: 'market_route', label: 'Розкрити чорний ринок чужих життів', next: 'route_market_12', requiresFlag: 'visited_market', effect: { flag: 'route_market' } },
      { id: 'tower_route', label: 'Піти за голосом із розбитого дзвону', next: 'route_tower_12', requiresFlag: 'visited_tower', effect: { flag: 'route_tower' } },
    ],
  },
  // Три довгі сюжетні маршрути. Вони зберігають різні таємниці та союзників
  // до спільної події в п'ятнадцятому розділі.
  route_academy_12: {
    id: 'route_academy_12', chapter: 12, chapterTitle: 'Розділ 12. Попіл академії', speaker: 'Каель', narration: 'first-person', character: 'mira', background: './images/backgrounds/academy-ruins.svg',
    text: 'Я повернувся до академії не через головний вхід, а крізь пролом у західній стіні. Під попелом знайшов список учнів, яких офіційно ніколи не існувало. Моє ім’я було викреслене сім разів. Міра впізнала почерк ректора — людини, яку вона вважала загиблою.',
    choices: [
      { id: 'academy_confront', label: 'Показати список Мірі й вимагати пояснень', next: 'route_academy_13', effect: { character: 'mira', trust: 1, flag: 'academy_shared_list' } },
      { id: 'academy_hide', label: 'Приховати список і самостійно проникнути в архів', next: 'route_academy_13', effect: { flag: 'academy_secret_list' } },
    ],
  },
  route_academy_13: {
    id: 'route_academy_13', chapter: 13, chapterTitle: 'Розділ 13. Клятва попелу', speaker: 'Міра', character: 'mira', background: './images/backgrounds/academy-archive.svg',
    text: 'За дверима архіву ми знайшли не документи, а кімнату з сімома порожніми кріслами. На кожному лежала форма Каеля з іншого життя. «Орден не просто приховав твої смерті, — сказала Міра. — Він щоразу обирав, ким ти маєш стати після повернення».',
    choices: [
      { id: 'academy_burn', label: 'Спалити архів, щоб орден не зміг повторити ритуал', next: 'route_academy_14', effect: { flag: 'academy_archive_burned' } },
      { id: 'academy_preserve', label: 'Зберегти докази й забрати реєстр', next: 'route_academy_14', effect: { flag: 'academy_evidence_saved' } },
    ],
  },
  route_academy_14: {
    id: 'route_academy_14', battle: true, chapter: 14, chapterTitle: 'Розділ 14. Ім’я з реєстру', speaker: 'Оповідач', narration: 'third-person', background: './images/backgrounds/academy-hall.svg',
    text: 'Коли над академією пролунав сигнал тривоги, з підземелля вийшли колишні учні — тепер безликі мисливці ордену. Каель упізнав серед них власного наставника. Той назвав його не Каелем, а номером сім. Відступати було нікуди.',
    choices: [
      { id: 'academy_resist', label: 'Залишитися й прийняти бій', next: 'chapter_fifteen_convergence', effect: { flag: 'academy_resisted' } },
      { id: 'academy_escape', label: 'Вивести Міру через таємний хід', next: 'chapter_fifteen_convergence', effect: { flag: 'academy_escaped' } },
    ],
  },
  route_market_12: {
    id: 'route_market_12', chapter: 12, chapterTitle: 'Розділ 12. Ринок без облич', speaker: 'Каель', narration: 'first-person', background: './images/backgrounds/underground-market.svg',
    text: 'Чорний жетон нагрівся, щойно я ступив у провулок, якого не було на жодній карті. Тут торгували не речами, а іменами. Торговець, якого я зустрів раніше, виявився посередником між живими та тими, хто стер себе з історії.',
    choices: [
      { id: 'market_pay', label: 'Заплатити власним спогадом за ім’я замовника', next: 'route_market_13', effect: { flag: 'market_paid_memory' } },
      { id: 'market_bargain', label: 'Обміняти чорний жетон на книгу боргів', next: 'route_market_13', requiresFlag: 'black_token', effect: { flag: 'market_book' } },
    ],
  },
  route_market_13: {
    id: 'route_market_13', chapter: 13, chapterTitle: 'Розділ 13. Борг за ім’я', speaker: 'Торговець', character: 'trader', background: './images/backgrounds/debt-vault.svg',
    text: '«Ти думаєш, що повернення безкоштовне? — торговець розгорнув книгу. — Кожного разу хтось віддавав за тебе частину свого життя». На сторінці з ім’ям Міри не було суми. Лише дата, яка ще не настала.',
    choices: [
      { id: 'market_free_mira', label: 'Спробувати анулювати борг Міри', next: 'route_market_14', effect: { character: 'mira', trust: 2, flag: 'market_mira_debt' } },
      { id: 'market_trace_buyer', label: 'Знайти того, хто купив твоє сьоме повернення', next: 'route_market_14', effect: { flag: 'market_traced_buyer' } },
    ],
  },
  route_market_14: {
    id: 'route_market_14', battle: true, chapter: 14, chapterTitle: 'Розділ 14. Покупець долі', speaker: 'Оповідач', narration: 'third-person', background: './images/backgrounds/debt-vault.svg',
    text: 'Сліди привели до аукціону, де лоти виставлялися ще до народження покупців. Коли Каель наблизився до пам’яті про сьому смерть, торги зірвалися: охоронці в масках замкнули зал, а істота з його голосом стрибнула з помосту. Тепер за лот доведеться битися.',
    choices: [
      { id: 'market_bid', label: 'Пробитися до помосту й викрити покупця', next: 'chapter_fifteen_convergence', effect: { flag: 'market_exposed_buyer' } },
      { id: 'market_steal', label: 'Викрасти лот під час сутички й вирватися назовні', next: 'chapter_fifteen_convergence', effect: { flag: 'market_stole_memory' } },
    ],
  },
  route_tower_12: {
    id: 'route_tower_12', chapter: 12, chapterTitle: 'Розділ 12. Дзвін, що пам’ятає', speaker: 'Каель', narration: 'first-person', background: './images/backgrounds/bell-tower.svg',
    text: 'Уламок дзвона відповів на мій дотик голосом, який я чув перед кожною смертю. Він назвав сім місць, де я прокидався після повернення. Перше було тут. Сьоме — ще не існувало.',
    choices: [
      { id: 'tower_answer', label: 'Відповісти голосу й дозволити йому вести', next: 'route_tower_13', effect: { flag: 'tower_followed_voice' } },
      { id: 'tower_silence', label: 'Заткнути дзвін і розірвати зв’язок', next: 'route_tower_13', effect: { flag: 'tower_silenced_voice' } },
    ],
  },
  route_tower_13: {
    id: 'route_tower_13', chapter: 13, chapterTitle: 'Розділ 13. Сім відлунь', speaker: 'Невідомий голос', background: './images/backgrounds/echo-realm.svg',
    text: 'Світ навколо розсипався на сім однакових вулиць. На кожній я побачив іншу версію себе: воїна, зрадника, втікача, цілителя, чудовисько, свідка й дитину. Вони не були спогадами. Кожен стверджував, що саме він — справжній Каель.',
    choices: [
      { id: 'tower_accept', label: 'Визнати всі сім версій частинами себе', next: 'route_tower_14', effect: { flag: 'tower_integrated_echoes' } },
      { id: 'tower_reject', label: 'Знищити відлуння, щоб залишитися єдиним', next: 'route_tower_14', effect: { flag: 'tower_destroyed_echoes' } },
    ],
  },
  route_tower_14: {
    id: 'route_tower_14', battle: true, chapter: 14, chapterTitle: 'Розділ 14. Той, хто дзвонить', speaker: 'Оповідач', narration: 'third-person', background: './images/backgrounds/echo-realm.svg',
    text: 'На останній вулиці стояв дзвонар без обличчя. Коли Каель простягнув руку до мотузки, дзвонар смикнув її — і сім відлунь матеріалізувалися в озброєних двійників. «Ти нарешті прийшов. Але місто не відпустить тебе без останнього випробування».',
    choices: [
      { id: 'tower_cut_rope', label: 'Перерізати мотузку крізь опір семи відлунь', next: 'chapter_fifteen_convergence', effect: { flag: 'tower_freed_city' } },
      { id: 'tower_take_rope', label: 'Підкорити дзвонаря й забрати мотузку собі', next: 'chapter_fifteen_convergence', effect: { flag: 'tower_claimed_bell' } },
    ],
  },
  chapter_fifteen_convergence: {
    id: 'chapter_fifteen_convergence', chapter: 15, chapterTitle: 'Розділ 15. Три дороги, одна рана', speaker: 'Оповідач', narration: 'third-person', background: './images/backgrounds/eirin-night.svg',
    text: 'Три різні дороги привели Каеля до однієї й тієї самої брами під містом. Але те, що він приніс із собою, було різним: попіл академії, борг чорного ринку або голос семи відлунь. Брама впізнала його — і відчинилася лише настільки, щоб показати нову загрозу.',
    choices: [
      { id: 'enter_gate', label: 'Увійти за браму й зустріти того, хто чекає', next: 'chapter_sixteen', effect: { flag: 'chapter_fifteen_complete' } },
    ],
  },
  chapter_sixteen: {
    id: 'chapter_sixteen', chapter: 16, chapterTitle: 'Розділ 16. Серце Ейріну', speaker: 'Невідомий', background: './images/backgrounds/eirin-core.svg',
    text: 'За брамою не було ні храму, ні підземелля. Там билося серце міста — величезний кристал, у якому відбивалися всі версії Каеля. Біля нього стояла постать, що мала обличчя, яке він пам’ятав краще за власне. «Ти прийшов не вперше», — сказала вона.',
    choices: [
      { id: 'ask_identity', label: 'Запитати, ким насправді є ця постать', next: 'chapter_seventeen', effect: { flag: 'asked_core_identity' } },
      { id: 'attack_core', label: 'Атакувати, не дозволивши їй знову керувати тобою', next: 'chapter_sixteen_battle', effect: { flag: 'attacked_core_guardian' } },
    ],
  },
  chapter_sixteen_battle: {
    id: 'chapter_sixteen_battle', battle: true, chapter: 16, chapterTitle: 'Розділ 16. Серце Ейріну', speaker: 'Оповідач', narration: 'third-person', background: './images/backgrounds/eirin-core.svg',
    text: 'Постать розірвала тишу одним рухом. Кристал випустив із себе уламки чужих життів, і кожен із них набув форми воїна. Каель упізнав у супротивнику власну силу — ту, яку колись замкнув у серці міста. Тепер доведеться здолати не лише охоронця, а й себе.',
    choices: [
      { id: 'core_overcome', label: 'Перемогти охоронця й розірвати його зв’язок із кристалом', next: 'chapter_seventeen', effect: { flag: 'core_guardian_defeated' } },
      { id: 'core_survive', label: 'Витримати натиск і знайти слабкість охоронця', next: 'chapter_seventeen', effect: { flag: 'core_guardian_survived' } },
    ],
  },
  chapter_seventeen: {
    id: 'chapter_seventeen', chapter: 17, chapterTitle: 'Розділ 17. Пам’ять як зброя', speaker: 'Оповідач', narration: 'third-person', background: './images/backgrounds/eirin-core.svg',
    text: 'Кристал показав Каелю не минуле, а можливі наслідки його рішень. У кожному майбутньому хтось із близьких платив за його свободу. Тепер вибір більше не стосувався того, кому довіряти. Він стосувався того, яку правду світ зможе пережити.',
    choices: [
      { id: 'share_memory', label: 'Повернути людям їхні спогади, навіть якщо це зруйнує місто', next: 'chapter_eighteen', effect: { flag: 'shared_all_memories' } },
      { id: 'keep_memory', label: 'Залишити спогади собі й захистити місто від правди', next: 'chapter_eighteen', effect: { flag: 'kept_all_memories' } },
    ],
  },
  chapter_eighteen: {
    id: 'chapter_eighteen', chapter: 18, chapterTitle: 'Розділ 18. Ціна свободи', speaker: 'Каель', narration: 'first-person', background: './images/backgrounds/eirin-core.svg',
    text: 'Я зрозумів, що сьома смерть не була кінцем. Це був договір, який я колись уклав сам із собою, щоб зупинити істоту всередині серця міста. Але договір можна змінити — якщо знайти того, хто пам’ятає його справжню ціну.',
    choices: [
      { id: 'seek_mira_truth', label: 'Попросити Міру назвати ціну договору', next: 'chapter_nineteen', requiresFlag: 'mira_alliance', effect: { character: 'mira', trust: 1, flag: 'asked_mira_contract' } },
      { id: 'seek_own_truth', label: 'Самостійно відновити останній спогад', next: 'chapter_nineteen', effect: { flag: 'recovered_contract_memory' } },
    ],
  },
  chapter_nineteen: {
    id: 'chapter_nineteen', chapter: 19, chapterTitle: 'Розділ 19. Перед останнім вибором', speaker: 'Міра', character: 'mira', background: './images/backgrounds/eirin-core.svg',
    text: 'Міра поклала долоню на кристал. «Я не прошу тебе рятувати мене. Я прошу вперше вирішити не заради мене й не заради міста, а тому, що ти сам вважаєш правильним». Кристал тріснув, відкриваючи шлях до останнього рішення.',
    choices: [
      { id: 'final_truth', label: 'Дізнатися повну правду про сьому смерть', next: 'chapter_twenty', effect: { flag: 'final_truth_path' } },
      { id: 'final_reset', label: 'Знищити механізм повернення назавжди', next: 'chapter_twenty', effect: { flag: 'final_reset_path' } },
    ],
  },
  chapter_twenty: {
    id: 'chapter_twenty', chapter: 20, chapterTitle: 'Розділ 20. Після долі', speaker: 'Оповідач', narration: 'third-person', background: './images/backgrounds/eirin-core.svg',
    text: 'Перед Каелем постали всі ті, чиї долі торкнулися його повернень. Одні вимагали відповіді, інші — забуття. Місто завмерло, очікуючи рішення, яке більше не можна буде переграти.',
    choices: [
      { id: 'ending_with_mira', label: 'Обрати майбутнє, у якому Міра залишається поруч', next: 'ending_mira', requiresFlag: 'mira_alliance', effect: { flag: 'chose_mira_future' } },
      { id: 'ending_alone', label: 'Обрати самотню свободу й зупинити цикл', next: 'ending_free', effect: { flag: 'chose_free_future' } },
    ],
  },
  ending_mira: {
    id: 'ending_mira', chapter: 21, chapterTitle: 'Фінал. Пам’ять двох', speaker: 'Міра', character: 'mira', background: './images/backgrounds/eirin-dawn.svg',
    text: 'Коли кристал згас, Міра вперше забула одну зі своїх попередніх смертей — і вперше змогла уявити майбутнє, якого не було в жодному циклі. Каель залишився поруч не як зброя й не як боржник, а як людина, що нарешті зробила власний вибір.',
    choices: [
      { id: 'continue_mira_epilogue', label: 'Залишитися з Мірою та дізнатися, що прийшло після світанку', next: 'after_mira_ending', effect: { flag: 'ending_mira_seen' } },
      { id: 'restart_mira', label: 'Почати нову історію', next: 'opening', effect: { flag: 'ending_mira_seen' } },
    ],
  },
  ending_free: {
    id: 'ending_free', chapter: 21, chapterTitle: 'Фінал. Місто без циклу', speaker: 'Каель', narration: 'first-person', background: './images/backgrounds/eirin-dawn.svg',
    text: 'Я знищив серце механізму й відпустив усі імена, які тримав у собі. Місто прокинулося без чужих спогадів. Міра стояла на мосту, але цього разу я не став просити її йти за мною. Вперше доля не знала мого наступного кроку.',
    choices: [
      { id: 'continue_free_epilogue', label: 'Піти за невідомим голосом за межі міста', next: 'after_free_ending', effect: { flag: 'ending_free_seen' } },
      { id: 'restart_free', label: 'Почати нову історію', next: 'opening', effect: { flag: 'ending_free_seen' } },
    ],
  },


  after_mira_ending: {
    id: 'after_mira_ending', chapter: 22, chapterTitle: 'Розділ 22. Те, що залишилося після світанку', speaker: 'Міра', character: 'mira', background: './images/backgrounds/eirin-dawn.svg',
    text: 'Ми думали, що світанок поставив крапку. Та за три дні Міра прокинулася від голосу, який назвав її ім’ям із життя, якого вона ніколи не проживала. На зап’ясті з’явився новий знак — не той, що пов’язував її з Каелем, а чужий, холодний і майже прозорий. «Це не спогад, — прошепотіла вона. — Це попередження».',
    choices: [
      { id: 'mira_follow_signal', label: 'Разом простежити за новим знаком', next: 'chapter_twenty_two', effect: { character: 'mira', trust: 2, closeness: 1, flag: 'followed_new_mark' } },
      { id: 'mira_hide_signal', label: 'Приховати знак і дати Мірі відпочити', next: 'chapter_twenty_two', effect: { character: 'mira', affection: 1, flag: 'hid_new_mark' } },
    ],
  },
  after_free_ending: {
    id: 'after_free_ending', chapter: 22, chapterTitle: 'Розділ 22. Голос за межею', speaker: 'Каель', narration: 'first-person', background: './images/backgrounds/eirin-dawn.svg',
    text: 'Я пішов із міста, не озираючись. На третю ніч почув голос із порожнього дзвона, якого не могло існувати після знищення серця циклу. Він вимовив моє ім’я — не те, яке я носив, а те, що було до всіх повернень. Я зрозумів: цикл був лише замком. Хтось досі тримав ключ.',
    choices: [
      { id: 'free_follow_voice', label: 'Піти на голос і знайти власне перше ім’я', next: 'chapter_twenty_two', effect: { flag: 'followed_first_name' } },
      { id: 'free_destroy_bell', label: 'Знищити дзвін, не дозволивши минулому повернутися', next: 'chapter_twenty_two', effect: { flag: 'destroyed_last_bell' } },
    ],
  },
  chapter_twenty_two: {
    id: 'chapter_twenty_two', chapter: 22, chapterTitle: 'Розділ 22. За межею циклу', speaker: 'Оповідач', narration: 'third-person', background: './images/backgrounds/echo-realm.svg',
    text: 'За межами Ейріну простягалася рівнина, де не було ні тіней, ні вітру. Посеред неї стояв чорний обеліск із тисячами імен. Одне з них щойно проступило свіжим світлом — ім’я Каеля до першого переродження. Коли він торкнувся каменю, обеліск відповів ударом, від якого земля розійшлася навпіл.',
    choices: [
      { id: 'touch_obelisk', label: 'Прийняти виклик і торкнутися імені', next: 'chapter_twenty_three', effect: { flag: 'touched_first_name' } },
      { id: 'break_obelisk', label: 'Розбити обеліск, поки він не відкрився повністю', next: 'chapter_twenty_three', effect: { flag: 'damaged_name_obelisk' } },
    ],
  },
  chapter_twenty_three: {
    id: 'chapter_twenty_three', battle: true, chapter: 23, chapterTitle: 'Розділ 23. Вартовий першого імені', speaker: 'Оповідач', narration: 'third-person', background: './images/backgrounds/echo-realm.svg',
    text: 'З тріщини в обеліску вийшов вартовий, зібраний із уламків усіх попередніх Каелів. Він володів кожною технікою, яку герой колись забув, і рухався на мить швидше за нього. «Ти можеш забрати своє ім’я, — промовив вартовий, — але тоді мусиш довести, що більше не станеш чиєюсь зброєю».',
    choices: [
      { id: 'guard_break', label: 'Перемогти вартового власною силою', next: 'chapter_twenty_four', effect: { flag: 'defeated_first_name_guard' } },
      { id: 'guard_disarm', label: 'Зламати його зброю й відмовитися від смертельного удару', next: 'chapter_twenty_four', effect: { flag: 'spared_first_name_guard' } },
    ],
  },
  chapter_twenty_four: {
    id: 'chapter_twenty_four', chapter: 24, chapterTitle: 'Розділ 24. Ім’я, яке обирають', speaker: 'Каель', narration: 'first-person', background: './images/backgrounds/eirin-core.svg',
    text: 'За вартовим не було ні трону, ні бога, ні нового серця механізму. Лише кімната з одним дзеркалом. У ньому я побачив себе до першої смерті — не героя й не лиходія, а хлопця, який сам погодився стерти власне ім’я, аби зупинити війну. Тепер я міг повернути його, але разом із ним повернулася б і причина, через яку я все забув.',
    choices: [
      { id: 'take_name', label: 'Повернути своє перше ім’я та прийняти правду', next: 'chapter_twenty_five', effect: { flag: 'reclaimed_first_name' } },
      { id: 'leave_name', label: 'Залишити минуле в дзеркалі й обрати себе теперішнього', next: 'chapter_twenty_five', effect: { flag: 'chose_present_self' } },
    ],
  },
  chapter_twenty_five: {
    id: 'chapter_twenty_five', chapter: 25, chapterTitle: 'Розділ 25. Після останньої смерті', speaker: 'Оповідач', narration: 'third-person', background: './images/backgrounds/eirin-dawn.svg',
    text: 'Обеліск згас. Уперше жодне ім’я не було прив’язане до чужої долі, а жоден дзвін не кликав Каеля назад. На обрії з’явилося місто — не Ейрін, а місце, якого ще не було на жодній карті. Там починалася історія, яку ніхто не міг переписати за нього.',
    choices: [
      { id: 'new_life', label: 'Зробити перший крок у нове життя', next: 'opening', effect: { flag: 'after_fate_true_epilogue' } },
      { id: 'stay_beyond', label: 'Залишитися за межею й стерегти шлях для інших', next: 'opening', effect: { flag: 'became_gatekeeper' } },
    ],
  },

}
