# TODO

## Чекає на «роби» (сайт)
- [ ] Об'єднати профілі (той самий рестлер під різними іменами) через `NAME_ALIASES`:
  Bradshaw → JBL; Cage → Brian Cage; Prince Puma → Ricochet; Bruto Creedo → Drew Kasper; Julio Creedo → Jacob Kasper;
  Big Ryck → Ezekiel Jackson; Chainsaw Charlie → Terry Funk; Dean Ambrose → Jon Moxley (основний); Dustin Runnels → Dustin Rhodes;
  Flash Funk → 2 Cold Scorpio; Johnny Mundo → John Morrison; Juventud → Juventud Guerrera; Ken Shemrock → Ken Shamrock;
  King Cuerno → Santos Escobar; Leon Slather → Leon Slater; Malakai Black = Aleister Black; Zack Ryder = Matt Cardona;
  Matt Riddle = Riddle; Mia Yim = Michin; Mike Rotundo = IRS; Randy Savage = Macho Man Randy Savage; Razor Ramon = Scott Hall;
  Ricky Starks = Ricky Saints; Sasha Banks = Mercedes Moné; Stardust = Cody Rhodes; Steven Regal = William Regal;
  Steven Richards = Stevie Richards; The Road Dogg = Road Dogg; The Undertaker = Undertaker; Zelina = Zelina Vega.
  Основним лишати того, хто має профіль у Notion. **Sin Cara → Místico лише у випусках до 2014** (пізніше це Hunico).
- [ ] Добірки гіммік-матчів (Hell in a Cell, Ladder, Steel Cage, WarGames…): тип матчу в рядку клікабельний, сторінка типу, розділ «Типи матчів» у Рейтингах.
- [ ] Плитка AEW на головній — прибрати жовту обводку (`ring` у HOME_BRANDS).
- [ ] Кнопка «480p» на сторінці випуску — трохи менша, одразу під «Дивитися в Telegram».
- [ ] «Подивитися потім» (watchlist) без реєстрації: Telegram CloudStorage + запасний localStorage; так само синхронізувати «Переглянуто».
- [ ] Кілька шоу в одну дату (NXT Stand & Deliver і WrestleMania): оцінку матчу з таблиці чіпляти до шоу, де в карді є ці учасники; інакше перевага PLE над NXT.
- [ ] Блок «Родина та зв'язки» у профілі (дзеркально в обидва боки). Дані — колонка Notion «Зв'язки» («Ім'я — хто; …») + поле в адмінці. Чернетка на ~95 рестлерів уже є (файл «Звязки чернетка.txt» у чаті).
- [ ] Прибрати всі написи «реслінг_гіг» (зараз потрапляють у «Якість»).

## Обговорити / відкладено
- [ ] Досягнення в профілях: перемоги в турнірах як ⭐-нагороди (John Cena Classic, KOTR, Royal Rumble, MITB, Tough Enough, NXT S1…), участь — текстовою колонкою «Досягнення». Скласти чернетку. (нагадування — 18.12)
- [ ] Оцінки випусків глядачами на сайті (без реєстрації, через Telegram). Потрібен свій бот; вирішити — окремо чи разом з оцінкою каналу. (нагадування — 18.12)

## Дані — виправити в Notion / каналі
- [ ] 22 померлих рестлери без дати смерті; Bronson Reed помилково позначений померлим.
- [ ] Описка: «Machi Man Randy Savage» → «Macho Man Randy Savage».
- [ ] ~80 профілів без фото; ~404 хештеги з таймкодів без профілю.
- [ ] Немає титулу WWE Divas у титулах.
- [ ] Розшифрувати вікові позначки 🟡, 🟨, окреме 🟥, 🔺➕.
- [ ] Точні дати: NXT Stand & Deliver 2026, NXT vs TNA Showdown 2025.
- [ ] Пост 729: у підписі помилково «480p».
- [ ] 14 частин відео без підпису, не прив'язані до шоу (пости 23, 48, 89, 1132, 1474, 1651…).
- [ ] 80 випусків без обкладинки в `posters/t/` (найстаріші пости: 26, 31, 34, 36…) — запустити `tools/first_frames.py`.
