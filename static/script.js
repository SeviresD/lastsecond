
// LastSecond — RPG-трекер.
// Игровые данные хранятся на сервере в SQLite.

const DAILY_LIMIT = 1500;

const TITLES = [
    "Новичок", "Исследователь", "Мастер дисциплины", "Покоритель целей",
    "Опытный герой", "Ветеран", "Герой легенд", "Архимастер",
    "Легенда гильдии", "Владыка свершений", "Мифический герой",
    "Повелитель испытаний", "Мастер приключений", "Легендарный стратег",
    "Властелин времени", "Верховный чемпион", "Бессмертная легенда",
    "Бог свершений"
];
const TITLE_LEVELS = [1, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85];
const MAX_LEVEL = 88;

const PRESET_TASKS = [
    { name: "Уборка рабочего стола", duration: 10, difficulty: "easy", description: "Навести порядок на столе или закрыть лишние вкладки в браузере." },
    { name: "Разминка без телефона", duration: 10, difficulty: "easy", description: "Потянуться, сделать лёгкую зарядку или пройтись по комнате." },
    { name: "Чтение главы или 10 страниц", duration: 15, difficulty: "easy", description: "Почитать книгу, статью или конспект без отвлечений." },
    { name: "Мини-повторение слов / правил", duration: 10, difficulty: "easy", description: "Прогнать карточки слов, формулы или термины." },
    { name: "Разбор заметок и задач", duration: 10, difficulty: "easy", description: "Выписать главные дела и навести порядок в мыслях." },
    { name: "Быстрая уборка в комнате", duration: 15, difficulty: "easy", description: "Убрать лишние вещи и проветрить комнату." },
    { name: "Вода и полезный перекус", duration: 10, difficulty: "easy", description: "Выпить стакан воды и приготовить нормальный перекус вместо снеков." },
    { name: "Свежий воздух без экрана", duration: 15, difficulty: "easy", description: "Выйти на балкон или прогуляться рядом с домом без ленты новостей." },
    { name: "Глубокий фокус над задачей", duration: 40, difficulty: "hard", description: "Поработать над важным проектом, уроком или задачей в режиме тишины." },
    { name: "Полная тренировка", duration: 45, difficulty: "hard", description: "Полноценная силовая, кардио или домашняя тренировка." },
    { name: "Уборка всей комнаты / наведение порядка", duration: 35, difficulty: "hard", description: "Разобрать шкаф, полки или рабочую зону до конца." },
    { name: "Учебный спринт", duration: 45, difficulty: "hard", description: "Разобраться в сложной теме, решить серию задач или подготовиться к контрольной." },
    { name: "Практика кода / творческий блок", duration: 40, difficulty: "hard", description: "Написать кусок кода, порисовать или собрать прототип без прокрастинации." },
    { name: "Генеральная цифровая чистка", duration: 30, difficulty: "hard", description: "Разобрать папки на ПК/телефоне, удалить лишнее и разложить файлы по местам." },
    { name: "Долгосрочный шаг вперед", duration: 50, difficulty: "hard", description: "Уделить время важной личной цели, портфолио или подготовке к чему-то большому." }
];

const THEME_ITEMS = [
    { id: "ocean", name: "Океан", desc: "Синие и бирюзовые оттенки спокойствия.", price: 600, icon: "🌊" },
    { id: "emerald", name: "Изумруд", desc: "Зелёные и мятные оттенки.", price: 620, icon: "💚" },
    { id: "neon", name: "Неоновая ночь", desc: "Фиолетовые и электрические синие оттенки.", price: 650, icon: "🌃" },
    { id: "scroll", name: "Древний свиток", desc: "Тёплый пергамент, бронза и загадочная атмосфера.", price: 750, icon: "📜" },
    { id: "forest", name: "Изумрудный лес", desc: "Глубокие зелёные оттенки и природное спокойствие.", price: 800, icon: "🌲" },
    { id: "aurora", name: "Северное сияние", desc: "Холодные бирюзовые и небесные переливы.", price: 900, icon: "🌌" },
    { id: "midnight", name: "Полночь", desc: "Графитовый интерфейс с серебряными акцентами.", price: 950, icon: "🌙" },
    { id: "lavender", name: "Лавандовый сон", desc: "Мягкие сиреневые и лиловые оттенки.", price: 700, icon: "🪻" }
];

const LANGUAGES = {
 ru: { complete:"Выполнено", rewardForCompletion:"Награда за выполнение", minutes:"мин.", selected:"Выбрана", active:"Активна", applyTheme:"Применить", focusCaption:"ТВОЁ ВРЕМЯ ПРИНАДЛЕЖИТ ТЕБЕ", rain:"Дождь", fire:"Камин", lofi:"Лоу-фай", clock:"Тиканье часов", off:"Без звука", navTasks:"Задания", navNotebook:"Список заданий", navShop:"Магазин", navInventory:"Инвентарь", navProfile:"Профиль", navTitles:"Титулы", navSettings:"Настройки", tasksTitle:"Ежедневные задания", notebookTitle:"Список заданий", shopTitle:"Магазин предметов", inventoryTitle:"Твой инвентарь", profileTitle:"Профиль героя", titlesTitle:"Коллекция титулов", settingsTitle:"Настройки", newTask:"＋ Новое задание", taskName:"Название задания", difficulty:"Сложность", easy:"Лёгкое", hard:"Сложное", duration:"Время на выполнение", startTask:"Начать задание", cancel:"Отмена", choosePreset:"Не знаешь, что выполнить?", presetHint:"Выбери одно из 15 готовых заданий", choose:"Выбрать", easyTasks:"Лёгкие задания · 10–15 минут", hardTasks:"Сложные задания · 30–50 минут", focus:"Режим фокуса", exitFocus:"Выйти из режима фокуса", sound:"Фоновый звук", soundOff:"Звук: выкл.", soundOn:"Звук: вкл.", themes:"Темы сайта", buy:"Купить", use:"Применить", owned:"Открыта", language:"Язык интерфейса", font:"Шрифт сайта", theme:"Цветовая тема", noTasks:"Пока нет заданий", createTask:"Создать задание", focusQuote:"Один шаг за раз. Не торопись — просто продолжай." },
 en: { complete:"Completed", rewardForCompletion:"Completion reward", minutes:"min", selected:"Selected", active:"Active", applyTheme:"Apply", focusCaption:"YOUR TIME BELONGS TO YOU", rain:"Rain", fire:"Fireplace", lofi:"Lo-fi", clock:"Clock ticking", off:"Off", navTasks:"Tasks", navNotebook:"Task list", navShop:"Shop", navInventory:"Inventory", navProfile:"Profile", navTitles:"Titles", navSettings:"Settings", tasksTitle:"Daily tasks", notebookTitle:"Task list", shopTitle:"Item shop", inventoryTitle:"Your inventory", profileTitle:"Hero profile", titlesTitle:"Title collection", settingsTitle:"Settings", newTask:"＋ New task", taskName:"Task name", difficulty:"Difficulty", easy:"Easy", hard:"Hard", duration:"Time limit", startTask:"Start task", cancel:"Cancel", choosePreset:"Not sure what to do?", presetHint:"Choose from 15 ready-made tasks", choose:"Choose", easyTasks:"Easy tasks · 10–15 minutes", hardTasks:"Hard tasks · 30–50 minutes", focus:"Focus mode", exitFocus:"Exit focus mode", sound:"Background sound", soundOff:"Sound: off", soundOn:"Sound: on", themes:"Website themes", buy:"Buy", use:"Apply", owned:"Unlocked", language:"Interface language", font:"Website font", theme:"Color theme", noTasks:"No tasks yet", createTask:"Create task", focusQuote:"One step at a time. Take your time — just keep going." },
 uz: { complete:"Bajarildi", rewardForCompletion:"Bajarish mukofoti", minutes:"daq.", selected:"Tanlangan", active:"Faol", applyTheme:"Qo‘llash", focusCaption:"VAQTINGIZ O‘ZINGIZGA TEGISHLI", rain:"Yomg‘ir", fire:"Kamin", lofi:"Lofi", clock:"Soat chiqillashi", off:"Ovozsiz", navTasks:"Vazifalar", navNotebook:"Vazifalar ro‘yxati", navShop:"Do‘kon", navInventory:"Jihozlar", navProfile:"Profil", navTitles:"Unvonlar", navSettings:"Sozlamalar", tasksTitle:"Kundalik vazifalar", notebookTitle:"Vazifalar ro‘yxati", shopTitle:"Buyumlar do‘koni", inventoryTitle:"Jihozlaringiz", profileTitle:"Qahramon profili", titlesTitle:"Unvonlar to‘plami", settingsTitle:"Sozlamalar", newTask:"＋ Yangi vazifa", taskName:"Vazifa nomi", difficulty:"Qiyinlik", easy:"Oson", hard:"Qiyin", duration:"Bajarish vaqti", startTask:"Vazifani boshlash", cancel:"Bekor qilish", choosePreset:"Nima qilishni bilmayapsizmi?", presetHint:"15 ta tayyor vazifadan birini tanlang", choose:"Tanlash", easyTasks:"Oson vazifalar · 10–15 daqiqa", hardTasks:"Qiyin vazifalar · 30–50 daqiqa", focus:"Diqqat rejimi", exitFocus:"Diqqat rejimidan chiqish", sound:"Fon ovozi", soundOff:"Ovoz: o‘chiq", soundOn:"Ovoz: yoqilgan", themes:"Sayt mavzulari", buy:"Sotib olish", use:"Qo‘llash", owned:"Ochilgan", language:"Interfeys tili", font:"Sayt shrifti", theme:"Rang mavzusi", noTasks:"Hozircha vazifalar yo‘q", createTask:"Vazifa yaratish", focusQuote:"Bir qadamdan. Shoshilmang — davom eting." },
 it: { complete:"Completato", rewardForCompletion:"Ricompensa completamento", minutes:"min", selected:"Selezionato", active:"Attivo", applyTheme:"Applica", focusCaption:"IL TUO TEMPO TI APPARTIENE", rain:"Pioggia", fire:"Camino", lofi:"Lo-fi", clock:"Ticchettio", off:"Spento", navTasks:"Attività", navNotebook:"Elenco attività", navShop:"Negozio", navInventory:"Inventario", navProfile:"Profilo", navTitles:"Titoli", navSettings:"Impostazioni", tasksTitle:"Attività quotidiane", notebookTitle:"Elenco attività", shopTitle:"Negozio di oggetti", inventoryTitle:"Il tuo inventario", profileTitle:"Profilo dell’eroe", titlesTitle:"Collezione di titoli", settingsTitle:"Impostazioni", newTask:"＋ Nuova attività", taskName:"Nome attività", difficulty:"Difficoltà", easy:"Facile", hard:"Difficile", duration:"Tempo disponibile", startTask:"Inizia attività", cancel:"Annulla", choosePreset:"Non sai cosa fare?", presetHint:"Scegli tra 15 attività predefinite", choose:"Scegli", easyTasks:"Attività facili · 10–15 minuti", hardTasks:"Attività difficili · 30–50 minuti", focus:"Modalità concentrazione", exitFocus:"Esci dalla concentrazione", sound:"Suono di sottofondo", soundOff:"Audio: spento", soundOn:"Audio: acceso", themes:"Temi del sito", buy:"Acquista", use:"Applica", owned:"Sbloccato", language:"Lingua dell’interfaccia", font:"Carattere del sito", theme:"Tema colore", noTasks:"Nessuna attività", createTask:"Crea attività", focusQuote:"Un passo alla volta. Non avere fretta — continua." },
 pt: { complete:"Concluído", rewardForCompletion:"Recompensa por conclusão", minutes:"min", selected:"Selecionado", active:"Ativo", applyTheme:"Aplicar", focusCaption:"SEU TEMPO PERTENCE A VOCÊ", rain:"Chuva", fire:"Lareira", lofi:"Lo-fi", clock:"Relógio", off:"Desligado", navTasks:"Tarefas", navNotebook:"Lista de tarefas", navShop:"Loja", navInventory:"Inventário", navProfile:"Perfil", navTitles:"Títulos", navSettings:"Configurações", tasksTitle:"Tarefas diárias", notebookTitle:"Lista de tarefas", shopTitle:"Loja de itens", inventoryTitle:"Seu inventário", profileTitle:"Perfil do herói", titlesTitle:"Coleção de títulos", settingsTitle:"Configurações", newTask:"＋ Nova tarefa", taskName:"Nome da tarefa", difficulty:"Dificuldade", easy:"Fácil", hard:"Difícil", duration:"Tempo disponível", startTask:"Iniciar tarefa", cancel:"Cancelar", choosePreset:"Não sabe o que fazer?", presetHint:"Escolha entre 15 tarefas prontas", choose:"Escolher", easyTasks:"Tarefas fáceis · 10–15 minutos", hardTasks:"Tarefas difíceis · 30–50 minutos", focus:"Modo de foco", exitFocus:"Sair do modo de foco", sound:"Som de fundo", soundOff:"Som: desligado", soundOn:"Som: ligado", themes:"Temas do site", buy:"Comprar", use:"Aplicar", owned:"Desbloqueado", language:"Idioma da interface", font:"Fonte do site", theme:"Tema de cores", noTasks:"Ainda não há tarefas", createTask:"Criar tarefa", focusQuote:"Um passo de cada vez. Sem pressa — continue." },
 tg: { complete:"Иҷро шуд", rewardForCompletion:"Мукофоти иҷро", minutes:"дақ.", selected:"Интихобшуда", active:"Фаъол", applyTheme:"Истифода", focusCaption:"ВАҚТИ ШУМО АЗ ШУМОСТ", rain:"Борон", fire:"Оташдон", lofi:"Лоу-фай", clock:"Тақ-тақи соат", off:"Хомӯш", navTasks:"Вазифаҳо", navNotebook:"Рӯйхати вазифаҳо", navShop:"Дӯкон", navInventory:"Анбор", navProfile:"Профил", navTitles:"Унвонҳо", navSettings:"Танзимот", tasksTitle:"Вазифаҳои ҳаррӯза", notebookTitle:"Рӯйхати вазифаҳо", shopTitle:"Дӯкони ашё", inventoryTitle:"Анбори шумо", profileTitle:"Профили қаҳрамон", titlesTitle:"Маҷмӯи унвонҳо", settingsTitle:"Танзимот", newTask:"＋ Вазифаи нав", taskName:"Номи вазифа", difficulty:"Душворӣ", easy:"Осон", hard:"Душвор", duration:"Вақти иҷро", startTask:"Оғози вазифа", cancel:"Бекор кардан", choosePreset:"Намедонед чӣ кор кунед?", presetHint:"Яке аз 15 вазифаи тайёрро интихоб кунед", choose:"Интихоб", easyTasks:"Вазифаҳои осон · 10–15 дақиқа", hardTasks:"Вазифаҳои душвор · 30–50 дақиқа", focus:"Ҳолати диққат", exitFocus:"Баромадан аз ҳолати диққат", sound:"Овози замина", soundOff:"Овоз: хомӯш", soundOn:"Овоз: фаъол", themes:"Мавзӯъҳои сайт", buy:"Харидан", use:"Истифода", owned:"Кушода шуд", language:"Забони интерфейс", font:"Ҳуруфи сайт", theme:"Мавзӯи ранг", noTasks:"Ҳоло вазифа нест", createTask:"Эҷоди вазифа", focusQuote:"Қадам ба қадам. Шитоб накунед — идома диҳед." }
};

const UI_TRANSLATIONS = {
 ru: {
  appearance:"ВНЕШНИЙ ВИД", appearanceDesc:"Выбери тему и шрифт. Настройки сохраняются автоматически.",
  colorTheme:"Цветовая тема", colorThemeDesc:"Меняет фон, панели, карточки, кнопки и акцентные цвета.",
  fontTitle:"Шрифт сайта", fontDesc:"Выбери шрифт для всего интерфейса.",
  themeTitle:"Мои темы", themeDesc:"Выбирай только темы, которые уже открыты в магазине.",
  activeTheme:"Активная тема", dailyPlan:"ПЛАН НА СЕГОДНЯ", yourTasks:"Твои задания",
  coinLimit:"Дневной лимит монет", newTaskTitle:"Новое задание", chooseChallenge:"Выбери задание и установи время выполнения",
  taskNameLabel:"Название задания", easyLabel:"Лёгкое", hardLabel:"Сложное", durationLabel:"Время выполнения",
  emptyTaskTitle:"Пока нет заданий", emptyTaskDesc:"Создай первое задание и начни получать награды.",
  activeEffects:"Активные эффекты", noEffects:"Пока нет активных эффектов", tradeGuild:"ТОРГОВАЯ ГИЛЬДИЯ",
  shopDesc:"Обменивай монеты на полезные предметы для приключения.", allItems:"Все предметы", potions:"Зелья", artifacts:"Артефакты", chests:"Сундуки", boosts:"Усиления",
  themeCollection:"КОЛЛЕКЦИЯ ТЕМ", themeBuyHint:"Купи новую атмосферу для своего приключения",
  notebookIntro:"ТВОИ ЛИЧНЫЕ ЦЕЛИ", notebookDesc:"Записывай цели, следи за прогрессом и сохраняй результаты.",
  addTask:"＋ Добавить задание", myNotebook:"Мой блокнот", saveTask:"Сохранить задание", profileIntro:"ПЕРСОНАЖ",
  profileDesc:"Твоя статистика и достижения в одном месте.", saveName:"Сохранить имя", progress:"ПРОГРЕСС", nextLevel:"Следующий уровень",
  heroPath:"ПУТЬ ГЕРОЯ", titlesDesc:"Новые титулы открываются по мере продвижения. Выбери тот, который отражает твой путь.",
  settingsIntro:"ВНЕШНИЙ ВИД", settingsTitleText:"Настройки интерфейса", inventoryDesc:"Используй расходуемые предметы и экипируй артефакты.",
  emptyInventory:"Инвентарь пуст", openShop:"Открыть магазин", rewardReceived:"Награда получена!", completed:"Выполнено",
  useButton:"Использовать", equip:"Экипировать", unequip:"Снять", apply:"Применить", buyButton:"Купить",
  languageDesc:"Выбери язык интерфейса.", activeThemeLabel:"Активная тема", fontLabel:"Стиль текста", resetAppearance:"Сбросить оформление",
  language:"Язык интерфейса", allFilter:"Все", notDone:"✕ Не сделано", inProgress:"◷ В процессе", done:"✓ Сделано",
  heroEyebrow:"ТВОЁ ПРИКЛЮЧЕНИЕ", heroTag:"ТВОЙ ПУТЬ НАЧИНАЕТСЯ", heroLine1:"Каждый день —", heroLine2:"новое приключение.",
  coinLabel:"монет", levelShort:"УР.", notebookNameLabel:"Название задания", notebookGoalLabel:"Цель задания", descriptionLabel:"Описание",
  notebookSave:"Сохранить задание", reviewQuestion:"Что ты успел сделать?", reviewSave:"Сохранить отзыв", shopAll:"Все предметы",
  inventorySlots:["СЛОТ АРТЕФАКТА I","СЛОТ АРТЕФАКТА II","СЛОТ АРТЕФАКТА III"],
  emptyNotebook:"Твой блокнот пока пуст", emptyNotebookDesc:"Добавь первое задание и начни двигаться к своей цели.",
  profileStats:["◈ Монеты","✧ Всего EXP","✓ Выполнено","♛ Открыто титулов"],
  notebookIntro:"ТВОИ ЛИЧНЫЕ ЦЕЛИ", inventoryIntro:"ТВОИ ПРИПАСЫ", titlesIntro:"ПУТЬ ГЕРОЯ",
  equipped:"Надет", available:"В наличии", unequipButton:"Снять", equipButton:"Экипировать", openButton:"Открыть",
  titleEquipped:"Сейчас надет", titleOpened:"Открыт", reachLevel:"Достигни {level} уровня", wearTitle:"Надеть титул",
  removeTitle:"Снять титул", remaining:"Осталось", buyItem:"Купить"
 },
 en: { appearance:"Appearance", appearanceDesc:"Choose a theme and font. Changes are saved automatically.", colorTheme:"Color theme", colorThemeDesc:"Changes the background, panels, cards, buttons and accents.", fontTitle:"Website font", fontDesc:"Choose a typeface for the interface.", themeTitle:"My themes", themeDesc:"Choose only themes unlocked in the shop.", activeTheme:"Active theme", dailyPlan:"TODAY’S PLAN", yourTasks:"Your tasks", coinLimit:"Daily coin limit", newTaskTitle:"New task", chooseChallenge:"Choose a challenge and set a time limit", taskNameLabel:"Task name", easyLabel:"Easy", hardLabel:"Hard", durationLabel:"Time limit", emptyTaskTitle:"No tasks yet", emptyTaskDesc:"Create your first task and start earning rewards.", activeEffects:"Active effects", noEffects:"No active effects yet", tradeGuild:"TRADING GUILD", shopDesc:"Exchange coins for useful items for your adventure.", allItems:"All items", potions:"Potions", artifacts:"Artifacts", chests:"Chests", boosts:"Boosts", themeCollection:"THEME COLLECTION", themeBuyHint:"Buy a new atmosphere for your journey", notebookIntro:"YOUR PERSONAL GOALS", notebookDesc:"Write down goals, track progress and save results.", addTask:"＋ Add task", myNotebook:"My notebook", saveTask:"Save task", profileIntro:"CHARACTER", profileDesc:"Your stats and achievements in one place.", saveName:"Save name", progress:"PROGRESS", nextLevel:"Next level", heroPath:"HERO’S PATH", titlesDesc:"New titles unlock as you progress. Choose the one that reflects your journey.", settingsIntro:"APPEARANCE", settingsTitleText:"Interface settings", inventoryDesc:"Use consumables and equip artifacts.", emptyInventory:"Inventory is empty", openShop:"Open shop", rewardReceived:"Reward received!", completed:"Completed", useButton:"Use", equip:"Equip", unequip:"Unequip", apply:"Apply", buyButton:"Buy" },
 uz: { appearance:"Tashqi ko‘rinish", appearanceDesc:"Mavzu va shriftni tanlang. O‘zgarishlar avtomatik saqlanadi.", colorTheme:"Rang mavzusi", colorThemeDesc:"Fon, panellar, kartalar, tugmalar va ranglarni o‘zgartiradi.", fontTitle:"Sayt shrifti", fontDesc:"Interfeys uchun shriftni tanlang.", themeTitle:"Mening mavzularim", themeDesc:"Faqat do‘konda ochilgan mavzularni tanlang.", activeTheme:"Faol mavzu", dailyPlan:"BUGUNGI REJA", yourTasks:"Vazifalaringiz", coinLimit:"Kunlik tanga chegarasi", newTaskTitle:"Yangi vazifa", chooseChallenge:"Sinovni tanlang va vaqt belgilang", taskNameLabel:"Vazifa nomi", easyLabel:"Oson", hardLabel:"Qiyin", durationLabel:"Bajarish vaqti", emptyTaskTitle:"Hozircha vazifalar yo‘q", emptyTaskDesc:"Birinchi vazifani yarating va mukofot to‘plashni boshlang.", activeEffects:"Faol effektlar", noEffects:"Hozircha faol effektlar yo‘q", tradeGuild:"SAVDO GILDIYASI", shopDesc:"Sarguzasht uchun foydali buyumlarni tangalarga almashtiring.", allItems:"Barcha buyumlar", potions:"Damlamalar", artifacts:"Artefaktlar", chests:"Sandqlar", boosts:"Kuchaytirgichlar", themeCollection:"MAVZULAR TO‘PLAMI", themeBuyHint:"Saytingiz uchun yangi muhit xarid qiling", notebookIntro:"SHAXSIY MAQSADLARINGIZ", notebookDesc:"Maqsadlarni yozing, bajarilishini kuzating va natijalarni saqlang.", addTask:"＋ Vazifa qo‘shish", myNotebook:"Mening daftarim", saveTask:"Vazifani saqlash", profileIntro:"QAHRAMON", profileDesc:"Statistika va yutuqlaringiz bir joyda.", saveName:"Ismni saqlash", progress:"RIVOJLANISH", nextLevel:"Keyingi daraja", heroPath:"QAHRAMON YO‘LI", titlesDesc:"Rivojlangan sari yangi unvonlar ochiladi.", settingsIntro:"TASHQI KO‘RINISH", settingsTitleText:"Interfeys sozlamalari", inventoryDesc:"Buyumlardan foydalaning va artefaktlarni taqing.", emptyInventory:"Jihozlar bo‘sh", openShop:"Do‘konni ochish", rewardReceived:"Mukofot olindi!", completed:"Bajarildi", useButton:"Foydalanish", equip:"Jihozlash", unequip:"Yechish", apply:"Qo‘llash", buyButton:"Sotib olish" },
 it: { appearance:"Aspetto", appearanceDesc:"Scegli tema e carattere. Le modifiche vengono salvate automaticamente.", colorTheme:"Tema colore", colorThemeDesc:"Modifica sfondo, pannelli, schede, pulsanti e accenti.", fontTitle:"Carattere del sito", fontDesc:"Scegli il carattere dell’interfaccia.", themeTitle:"I miei temi", themeDesc:"Scegli solo i temi sbloccati nel negozio.", activeTheme:"Tema attivo", dailyPlan:"PIANO DI OGGI", yourTasks:"Le tue attività", coinLimit:"Limite giornaliero di monete", newTaskTitle:"Nuova attività", chooseChallenge:"Scegli una sfida e imposta il tempo", taskNameLabel:"Nome attività", easyLabel:"Facile", hardLabel:"Difficile", durationLabel:"Tempo disponibile", emptyTaskTitle:"Nessuna attività", emptyTaskDesc:"Crea la tua prima attività e inizia a ottenere ricompense.", activeEffects:"Effetti attivi", noEffects:"Nessun effetto attivo", tradeGuild:"GILDA COMMERCIALE", shopDesc:"Scambia monete per oggetti utili alla tua avventura.", allItems:"Tutti gli oggetti", potions:"Pozioni", artifacts:"Artefatti", chests:"Forzieri", boosts:"Potenziamenti", themeCollection:"COLLEZIONE TEMI", themeBuyHint:"Acquista una nuova atmosfera", notebookIntro:"I TUOI OBIETTIVI", notebookDesc:"Scrivi i tuoi obiettivi, segui i progressi e salva i risultati.", addTask:"＋ Aggiungi attività", myNotebook:"Il mio taccuino", saveTask:"Salva attività", profileIntro:"PERSONAGGIO", profileDesc:"Statistiche e risultati in un unico posto.", saveName:"Salva nome", progress:"PROGRESSI", nextLevel:"Prossimo livello", heroPath:"PERCORSO DELL’EROE", titlesDesc:"Nuovi titoli si sbloccano con i progressi.", settingsIntro:"ASPETTO", settingsTitleText:"Impostazioni interfaccia", inventoryDesc:"Usa consumabili ed equipaggia artefatti.", emptyInventory:"Inventario vuoto", openShop:"Apri negozio", rewardReceived:"Ricompensa ricevuta!", completed:"Completato", useButton:"Usa", equip:"Equipaggia", unequip:"Rimuovi", apply:"Applica", buyButton:"Acquista" },
 pt: { appearance:"Aparência", appearanceDesc:"Escolha um tema e uma fonte. As alterações são salvas automaticamente.", colorTheme:"Tema de cores", colorThemeDesc:"Altera fundo, painéis, cartões, botões e destaques.", fontTitle:"Fonte do site", fontDesc:"Escolha a fonte da interface.", themeTitle:"Meus temas", themeDesc:"Escolha apenas temas desbloqueados na loja.", activeTheme:"Tema ativo", dailyPlan:"PLANO DE HOJE", yourTasks:"Suas tarefas", coinLimit:"Limite diário de moedas", newTaskTitle:"Nova tarefa", chooseChallenge:"Escolha um desafio e defina o tempo", taskNameLabel:"Nome da tarefa", easyLabel:"Fácil", hardLabel:"Difícil", durationLabel:"Tempo disponível", emptyTaskTitle:"Ainda não há tarefas", emptyTaskDesc:"Crie sua primeira tarefa e comece a ganhar recompensas.", activeEffects:"Efeitos ativos", noEffects:"Nenhum efeito ativo", tradeGuild:"GUILDA COMERCIAL", shopDesc:"Troque moedas por itens úteis para sua aventura.", allItems:"Todos os itens", potions:"Poções", artifacts:"Artefatos", chests:"Baús", boosts:"Impulsos", themeCollection:"COLEÇÃO DE TEMAS", themeBuyHint:"Compre uma nova atmosfera", notebookIntro:"SEUS OBJETIVOS", notebookDesc:"Anote objetivos, acompanhe o progresso e salve resultados.", addTask:"＋ Adicionar tarefa", myNotebook:"Meu caderno", saveTask:"Salvar tarefa", profileIntro:"PERSONAGEM", profileDesc:"Suas estatísticas e conquistas em um só lugar.", saveName:"Salvar nome", progress:"PROGRESSO", nextLevel:"Próximo nível", heroPath:"JORNADA DO HERÓI", titlesDesc:"Novos títulos são desbloqueados conforme você avança.", settingsIntro:"APARÊNCIA", settingsTitleText:"Configurações da interface", inventoryDesc:"Use consumíveis e equipe artefatos.", emptyInventory:"Inventário vazio", openShop:"Abrir loja", rewardReceived:"Recompensa recebida!", completed:"Concluído", useButton:"Usar", equip:"Equipar", unequip:"Desequipar", apply:"Aplicar", buyButton:"Comprar" },
 tg: { appearance:"Намуди зоҳирӣ", appearanceDesc:"Мавзӯъ ва ҳуруфро интихоб кунед. Тағйирот худкор нигоҳ дошта мешаванд.", colorTheme:"Мавзӯи ранг", colorThemeDesc:"Замина, панелҳо, кортҳо ва тугмаҳоро тағйир медиҳад.", fontTitle:"Ҳуруфи сайт", fontDesc:"Ҳуруфи интерфейсро интихоб кунед.", themeTitle:"Мавзӯъҳои ман", themeDesc:"Танҳо мавзӯъҳои кушодашударо интихоб кунед.", activeTheme:"Мавзӯи фаъол", dailyPlan:"Нақшаи ИМРӮЗ", yourTasks:"Вазифаҳои шумо", coinLimit:"Ҳадди тангаҳои рӯзона", newTaskTitle:"Вазифаи нав", chooseChallenge:"Санҷиш ва вақти онро интихоб кунед", taskNameLabel:"Номи вазифа", easyLabel:"Осон", hardLabel:"Душвор", durationLabel:"Вақти иҷро", emptyTaskTitle:"Ҳоло вазифа нест", emptyTaskDesc:"Вазифаи аввалро созед ва мукофот гиред.", activeEffects:"Таъсирҳои фаъол", noEffects:"Ҳоло таъсири фаъол нест", tradeGuild:"ГИЛДИЯИ ТИҶОРАТӢ", shopDesc:"Тангаҳоро ба ашёи муфид иваз кунед.", allItems:"Ҳамаи ашё", potions:"Доруҳо", artifacts:"Осор", chests:"Сандуқҳо", boosts:"Қувватдиҳандаҳо", themeCollection:"МАҶМУИ МАВЗӮЪҲО", themeBuyHint:"Муҳити нави сайтро харед", notebookIntro:"ҲАДАФҲОИ ШАХСӢ", notebookDesc:"Ҳадафҳоро нависед ва пешрафтро пайгирӣ кунед.", addTask:"＋ Иловаи вазифа", myNotebook:"Дафтари ман", saveTask:"Нигоҳ доштани вазифа", profileIntro:"ҚАҲРАМОН", profileDesc:"Омор ва дастовардҳои шумо дар як ҷо.", saveName:"Нигоҳ доштани ном", progress:"ПЕШРАФТ", nextLevel:"Сатҳи навбатӣ", heroPath:"РОҲИ ҚАҲРАМОН", titlesDesc:"Бо пешрафт унвонҳои нав кушода мешаванд.", settingsIntro:"НАМУДИ ЗОҲИРӢ", settingsTitleText:"Танзимоти интерфейс", inventoryDesc:"Ашёро истифода баред ва осорро пӯшед.", emptyInventory:"Анбор холӣ аст", openShop:"Кушодани дӯкон", rewardReceived:"Мукофот гирифта шуд!", completed:"Иҷро шуд", useButton:"Истифода", equip:"Пӯшидан", unequip:"Гирифтан", apply:"Истифода", buyButton:"Харидан" }
};
Object.assign(LANGUAGES.ru, {heroEyebrow:"ТВОЁ ПРИКЛЮЧЕНИЕ", heroTag:"ТВОЙ ПУТЬ НАЧИНАЕТСЯ", heroLine1:"Каждый день —", heroLine2:"новое приключение.", coinLabel:"монет", levelShort:"УР.", notebookNameLabel:"Название задания", notebookGoalLabel:"Цель задания", descriptionLabel:"Описание", notebookSave:"Сохранить задание", reviewQuestion:"Что ты успел сделать?", reviewSave:"Сохранить Review", shopAll:"Все предметы", inventorySlots:["СЛОТ АРТЕФАКТА I","СЛОТ АРТЕФАКТА II","СЛОТ АРТЕФАКТА III"], emptyNotebook:"Твой блокнот пока пуст", emptyNotebookDesc:"Добавь первое задание и начни двигаться к своей цели.", profileStats:["◈ Монеты","✧ Всего EXP","✓ Выполнено","♛ Открыто титулов"],  languageDesc:"Выбери язык интерфейса.", activeThemeLabel:"Активная тема", fontLabel:"Стиль текста", resetAppearance:"Сбросить оформление", notebookIntro:"ТВОИ ЛИЧНЫЕ ЦЕЛИ", notebookDesc:"Записывай свои цели, следи за выполнением и сохраняй результаты.", myNotebook:"Мой блокнот", inventoryIntro:"ТВОИ ПРИПАСЫ", inventoryDesc:"Используй расходуемые предметы и экипируй найденные артефакты.", profileIntro:"ПЕРСОНАЖ", profileDesc:"Твоя статистика и достижения в одном месте.", titlesIntro:"ПУТЬ ГЕРОЯ", titlesDesc:"Новые титулы открываются по мере продвижения.", allFilter:"Все", notDone:"✕ Не сделано", inProgress:"◷ В процессе", done:"✓ Сделано" });
Object.assign(LANGUAGES.en, {heroEyebrow:"YOUR ADVENTURE", heroTag:"YOUR JOURNEY BEGINS", heroLine1:"Every day —", heroLine2:"a new adventure.", coinLabel:"coins", levelShort:"LVL", notebookNameLabel:"Task name", notebookGoalLabel:"Task goal", descriptionLabel:"Description", notebookSave:"Save task", reviewQuestion:"What did you accomplish?", reviewSave:"Save review", shopAll:"All items", inventorySlots:["ARTIFACT SLOT I","ARTIFACT SLOT II","ARTIFACT SLOT III"], emptyNotebook:"Your notebook is empty", emptyNotebookDesc:"Add your first task and start moving toward your goal.", profileStats:["◈ Coins","✧ Total EXP","✓ Completed","♛ Titles unlocked"],  languageDesc:"Choose the interface language.", activeThemeLabel:"Active theme", fontLabel:"Text style", resetAppearance:"Reset appearance", notebookIntro:"YOUR PERSONAL GOALS", myNotebook:"My notebook", inventoryIntro:"YOUR SUPPLIES", titlesIntro:"HERO’S PATH", allFilter:"All", notDone:"✕ Not done", inProgress:"◷ In progress", done:"✓ Done" });
Object.assign(LANGUAGES.uz, {heroEyebrow:"SIZNING SARGUZASHTINGIZ", heroTag:"SIZNING YO‘LINGIZ BOSHLANADI", heroLine1:"Har kun —", heroLine2:"yangi sarguzasht.", coinLabel:"tanga", levelShort:"DARAJA", notebookNameLabel:"Vazifa nomi", notebookGoalLabel:"Vazifa maqsadi", descriptionLabel:"Tavsif", notebookSave:"Vazifani saqlash", reviewQuestion:"Nimalarga ulgurdingiz?", reviewSave:"Reviewni saqlash", shopAll:"Barcha buyumlar", inventorySlots:["ARTEFAKT UYASI I","ARTEFAKT UYASI II","ARTEFAKT UYASI III"], emptyNotebook:"Daftaringiz hozircha bo‘sh", emptyNotebookDesc:"Birinchi vazifani qo‘shing va maqsad sari yuring.", profileStats:["◈ Tangalar","✧ Jami EXP","✓ Bajarildi","♛ Ochilgan unvonlar"],  languageDesc:"Interfeys tilini tanlang.", activeThemeLabel:"Faol mavzu", fontLabel:"Matn uslubi", resetAppearance:"Ko‘rinishni tiklash", notebookIntro:"SHAXSIY MAQSADLARINGIZ", myNotebook:"Mening daftarim", inventoryIntro:"JIHOZLARINGIZ", titlesIntro:"QAHRAMON YO‘LI", allFilter:"Barchasi", notDone:"✕ Bajarilmadi", inProgress:"◷ Jarayonda", done:"✓ Bajarildi" });
Object.assign(LANGUAGES.it, {heroEyebrow:"LA TUA AVVENTURA", heroTag:"IL TUO VIAGGIO INIZIA", heroLine1:"Ogni giorno —", heroLine2:"una nuova avventura.", coinLabel:"monete", levelShort:"LIV.", notebookNameLabel:"Nome attività", notebookGoalLabel:"Obiettivo", descriptionLabel:"Descrizione", notebookSave:"Salva attività", reviewQuestion:"Cosa sei riuscito a fare?", reviewSave:"Salva Review", shopAll:"Tutti gli oggetti", inventorySlots:["SLOT ARTEFATTO I","SLOT ARTEFATTO II","SLOT ARTEFATTO III"], emptyNotebook:"Il tuo taccuino è vuoto", emptyNotebookDesc:"Aggiungi la prima attività e avvicinati al tuo obiettivo.", profileStats:["◈ Monete","✧ EXP totale","✓ Completate","♛ Titoli sbloccati"],  languageDesc:"Scegli la lingua dell’interfaccia.", activeThemeLabel:"Tema attivo", fontLabel:"Stile del testo", resetAppearance:"Ripristina aspetto", notebookIntro:"I TUOI OBIETTIVI", myNotebook:"Il mio taccuino", inventoryIntro:"LE TUE SCORTE", titlesIntro:"PERCORSO DELL’EROE", allFilter:"Tutti", notDone:"✕ Da fare", inProgress:"◷ In corso", done:"✓ Fatto" });
Object.assign(LANGUAGES.pt, {heroEyebrow:"SUA AVENTURA", heroTag:"SUA JORNADA COMEÇA", heroLine1:"Cada dia —", heroLine2:"uma nova aventura.", coinLabel:"moedas", levelShort:"NV.", notebookNameLabel:"Nome da tarefa", notebookGoalLabel:"Objetivo da tarefa", descriptionLabel:"Descrição", notebookSave:"Salvar tarefa", reviewQuestion:"O que você conseguiu fazer?", reviewSave:"Salvar Review", shopAll:"Todos os itens", inventorySlots:["ESPAÇO DE ARTEFATO I","ESPAÇO DE ARTEFATO II","ESPAÇO DE ARTEFATO III"], emptyNotebook:"Seu caderno está vazio", emptyNotebookDesc:"Adicione sua primeira tarefa e avance rumo ao seu objetivo.", profileStats:["◈ Moedas","✧ EXP total","✓ Concluídas","♛ Títulos desbloqueados"],  languageDesc:"Escolha o idioma da interface.", activeThemeLabel:"Tema ativo", fontLabel:"Estilo do texto", resetAppearance:"Redefinir aparência", notebookIntro:"SEUS OBJETIVOS", myNotebook:"Meu caderno", inventoryIntro:"SEUS SUPRIMENTOS", titlesIntro:"JORNADA DO HERÓI", allFilter:"Todos", notDone:"✕ Não feito", inProgress:"◷ Em andamento", done:"✓ Feito" });
Object.assign(LANGUAGES.tg, {heroEyebrow:"САЁҲАТИ ШУМО", heroTag:"РОҲИ ШУМО ОҒОЗ МЕШАВАД", heroLine1:"Ҳар рӯз —", heroLine2:"саргузашти нав.", coinLabel:"танга", levelShort:"САТ.", notebookNameLabel:"Номи вазифа", notebookGoalLabel:"Ҳадафи вазифа", descriptionLabel:"Тавсиф", notebookSave:"Нигоҳ доштани вазифа", reviewQuestion:"Чиро иҷро карда тавонистед?", reviewSave:"Нигоҳ доштани Review", shopAll:"Ҳамаи ашё", inventorySlots:["ҶОЙИ ОСОР I","ҶОЙИ ОСОР II","ҶОЙИ ОСОР III"], emptyNotebook:"Дафтари шумо холӣ аст", emptyNotebookDesc:"Вазифаи аввалро илова кунед ва ба сӯи ҳадаф равед.", profileStats:["◈ Тангаҳо","✧ EXP умумӣ","✓ Иҷрошуда","♛ Унвонҳои кушода"],  languageDesc:"Забони интерфейсро интихоб кунед.", activeThemeLabel:"Мавзӯи фаъол", fontLabel:"Услуби матн", resetAppearance:"Барқарор кардани намуди зоҳирӣ", notebookIntro:"ҲАДАФҲОИ ШАХСӢ", myNotebook:"Дафтари ман", inventoryIntro:"ЗАХИРАҲОИ ШУМО", titlesIntro:"РОҲИ ҚАҲРАМОН", allFilter:"Ҳама", notDone:"✕ Иҷро нашудааст", inProgress:"◷ Дар иҷро", done:"✓ Иҷро шуд" });

Object.assign(LANGUAGES.ru, { equipped:"Надет", available:"В наличии", unequipButton:"Снять", equipButton:"Экипировать", openButton:"Открыть", useButton:"Использовать", titleEquipped:"Сейчас надет", titleOpened:"Открыт", reachLevel:"Достигни {level} уровня", wearTitle:"Надеть титул", removeTitle:"Снять титул", remaining:"Осталось", buyItem:"Купить" });
Object.assign(LANGUAGES.en, { equipped:"Equipped", available:"Available", unequipButton:"Unequip", equipButton:"Equip", openButton:"Open", useButton:"Use", titleEquipped:"Currently equipped", titleOpened:"Unlocked", reachLevel:"Reach level {level}", wearTitle:"Equip title", removeTitle:"Remove title", remaining:"Remaining", buyItem:"Buy" });
Object.assign(LANGUAGES.uz, { equipped:"Taqilgan", available:"Mavjud", unequipButton:"Yechish", equipButton:"Jihozlash", openButton:"Ochish", useButton:"Foydalanish", titleEquipped:"Hozir taqilgan", titleOpened:"Ochildi", reachLevel:"{level}-darajaga yeting", wearTitle:"Unvonni taqish", removeTitle:"Unvonni yechish", remaining:"Qoldi", buyItem:"Sotib olish" });
Object.assign(LANGUAGES.it, { equipped:"Equipaggiato", available:"Disponibile", unequipButton:"Rimuovi", equipButton:"Equipaggia", openButton:"Apri", useButton:"Usa", titleEquipped:"Attualmente equipaggiato", titleOpened:"Sbloccato", reachLevel:"Raggiungi il livello {level}", wearTitle:"Indossa titolo", removeTitle:"Rimuovi titolo", remaining:"Rimanenti", buyItem:"Acquista" });
Object.assign(LANGUAGES.pt, { equipped:"Equipado", available:"Disponível", unequipButton:"Desequipar", equipButton:"Equipar", openButton:"Abrir", useButton:"Usar", titleEquipped:"Atualmente equipado", titleOpened:"Desbloqueado", reachLevel:"Alcance o nível {level}", wearTitle:"Equipar título", removeTitle:"Remover título", remaining:"Restante", buyItem:"Comprar" });
Object.assign(LANGUAGES.tg, { equipped:"Пӯшида", available:"Мавҷуд", unequipButton:"Гирифтан", equipButton:"Пӯшидан", openButton:"Кушодан", useButton:"Истифода", titleEquipped:"Ҳоло пӯшида аст", titleOpened:"Кушода шуд", reachLevel:"Ба сатҳи {level} расед", wearTitle:"Пӯшидани унвон", removeTitle:"Гирифтани унвон", remaining:"Боқӣ монд", buyItem:"Харидан" });

Object.assign(LANGUAGES.ru, {languageUpdated:"Язык интерфейса изменён.", appearanceReset:"Оформление сброшено.", themeUpdated:"Цветовая тема изменена.", fontUpdated:"Шрифт изменён.", fontSample:"Твой путь начинается здесь — LastSecond 123"});
Object.assign(LANGUAGES.en, {languageUpdated:"Interface language updated.", appearanceReset:"Appearance reset.", themeUpdated:"Color theme updated.", fontUpdated:"Font updated.", fontSample:"Your journey starts here — LastSecond 123"});
Object.assign(LANGUAGES.uz, {languageUpdated:"Interfeys tili o‘zgartirildi.", appearanceReset:"Ko‘rinish tiklandi.", themeUpdated:"Rang mavzusi o‘zgartirildi.", fontUpdated:"Shrift o‘zgartirildi.", fontSample:"Sizning yo‘lingiz shu yerdan boshlanadi — LastSecond 123"});
Object.assign(LANGUAGES.it, {languageUpdated:"Lingua dell’interfaccia aggiornata.", appearanceReset:"Aspetto ripristinato.", themeUpdated:"Tema colore aggiornato.", fontUpdated:"Carattere aggiornato.", fontSample:"Il tuo viaggio inizia qui — LastSecond 123"});
Object.assign(LANGUAGES.pt, {languageUpdated:"Idioma da interface atualizado.", appearanceReset:"Aparência redefinida.", themeUpdated:"Tema de cores atualizado.", fontUpdated:"Fonte atualizada.", fontSample:"Sua jornada começa aqui — LastSecond 123"});
Object.assign(LANGUAGES.tg, {languageUpdated:"Забони интерфейс тағйир ёфт.", appearanceReset:"Намуди зоҳирӣ барқарор шуд.", themeUpdated:"Мавзӯи ранг тағйир ёфт.", fontUpdated:"Ҳуруф тағйир ёфт.", fontSample:"Роҳи шумо аз ин ҷо оғоз мешавад — LastSecond 123"});

Object.keys(UI_TRANSLATIONS).forEach(lang => Object.assign(LANGUAGES[lang], UI_TRANSLATIONS[lang]));


// Строки, которые должны корректно переключаться при каждом выборе языка.
const TASKS_UI_TEXT = {
 ru:{coinLimit:"Дневной лимит монет",activeEffects:"Активные эффекты",noEffects:"Пока нет активных эффектов",emptyTaskTitle:"Пока нет заданий",emptyTaskDesc:"Создай первое задание и начни собирать награды."},
 en:{coinLimit:"Daily coin limit",activeEffects:"Active effects",noEffects:"No active effects yet",emptyTaskTitle:"No tasks yet",emptyTaskDesc:"Create your first task and start earning rewards."},
 uz:{coinLimit:"Kunlik tanga chegarasi",activeEffects:"Faol effektlar",noEffects:"Hozircha faol effektlar yo‘q",emptyTaskTitle:"Hozircha vazifalar yo‘q",emptyTaskDesc:"Birinchi vazifani yarating va mukofot to‘plashni boshlang."},
 it:{coinLimit:"Limite giornaliero di monete",activeEffects:"Effetti attivi",noEffects:"Nessun effetto attivo",emptyTaskTitle:"Nessuna attività",emptyTaskDesc:"Crea la tua prima attività e inizia a ottenere ricompense."},
 pt:{coinLimit:"Limite diário de moedas",activeEffects:"Efeitos ativos",noEffects:"Nenhum efeito ativo",emptyTaskTitle:"Ainda não há tarefas",emptyTaskDesc:"Crie sua primeira tarefa e comece a ganhar recompensas."},
 tg:{coinLimit:"Ҳадди тангаҳои рӯзона",activeEffects:"Таъсирҳои фаъол",noEffects:"Ҳоло таъсири фаъол нест",emptyTaskTitle:"Ҳоло вазифа нест",emptyTaskDesc:"Вазифаи аввалро созед ва мукофот гиред."}
};
const ACH_NAV = {
 ru:["Достижения"], en:["Achievements"], uz:["Yutuqlar"], it:["Obiettivi"], pt:["Conquistas"], tg:["Дастовардҳо"]
};
Object.keys(ACH_NAV).forEach(language => {
    LANGUAGES[language].navAchievements = ACH_NAV[language][0];
    LANGUAGES[language].achievementsTitle = ACH_NAV[language][0];
});
Object.keys(TASKS_UI_TEXT).forEach(language => Object.assign(LANGUAGES[language], TASKS_UI_TEXT[language]));

function tr(key) {
    const lang = state && LANGUAGES[state.language] ? state.language : "ru";
    return LANGUAGES[lang][key] || LANGUAGES.ru[key] || key;
}

const FOCUS_SOUND = { context: null, source: null, gain: null, timer: null, active: false };
let focusTaskId = null;

const QUOTES = [
    "Уважай своё время — выполняй сегодня то, что запланировал.",
    "Дисциплина начинается там, где заканчиваются отговорки.",
    "Сосредоточенность — ключ к выполнению любой задачи.",
    "Не жди подходящего момента, создавай его своими действиями.",
    "Каждое выполненное задание приближает тебя к цели.",
    "Успех — это результат ежедневных стараний.",
    "Время ограничено, поэтому используй его с умом.",
    "Лучше сделать немного сегодня, чем сожалеть о бездействии завтра.",
    "Трудолюбие превращает намерения в реальные результаты.",
    "Не позволяй отвлечениям управлять твоим временем.",
    "Ответственность — это выполнять обещанное самому себе.",
    "Большие достижения начинаются с маленьких задач.",
    "Не количество часов определяет результат, а концентрация.",
    "Старайся не ради идеального результата, а ради прогресса.",
    "Дедлайн учит ценить время, а дисциплина помогает его соблюдать.",
    "Я не откладываю задание на потом, я даю ему время созреть.",
    "Мой главный талант — начинать волноваться за день до дедлайна.",
    "Планировал закончить заранее, но заранее оказалось слишком рано.",
    "Концентрация на максимуме: уже 20 минут смотрю на задание.",
    "Дедлайн — единственная причина, по которой я становлюсь продуктивным."
];

let state = null;
let ITEMS = [];
let currentTab = "tasks";
let shopFilter = "all";
let loading = false;
const expiringTasks = new Set();

// Переменные списка заданий.
let notebookFilter = "all";
let notebookSpread = 0;
let notebookFlipping = false;
const TASKS_PER_PAGE = 2;
let editingNotebookTaskId = null;
let reviewingNotebookTaskId = null;


// -----------------------------
// Работа с сервером
// -----------------------------

async function api(action, data = {}) {
    const response = await fetch("/api/action", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            action: action,
            ...data
        })
    });

    let result;

    try {
        result = await response.json();
    } catch (error) {
        throw new Error("Сервер вернул некорректный ответ. Проверь консоль main.py.");
    }

    if (!result.ok) {
        throw new Error(result.error || "Не удалось выполнить действие.");
    }

    if (result.state) {
        state = result.state;
    }

    return result;
}


async function loadState() {
    try {
        const response = await fetch("/api/state");
        const result = await response.json();

        if (!result.ok) {
            throw new Error("Не удалось загрузить сохранение.");
        }

        state = result.state;
        ITEMS = result.items;
        ACH_CATALOG = result.achievements || [];
        window.PREMIUM_CFG = result.premium || { packs: [], items: [], auras: [], currency: "" };

        renderAll();
        maybeShowDailyGift();

    } catch (error) {
        console.error(error);
        toast("Не удалось подключиться к серверу. Проверь main.py.", "error");
    }
}


async function runAction(action, data = {}, message = "") {
    if (loading) return;

    loading = true;

    try {
        const result = await api(action, data);

        renderAll();

        if (message) {
            toast(message, "success");
        }

        return result;

    } catch (error) {
        toast(error.message || "Ошибка соединения с сервером.", "error");
    } finally {
        loading = false;
    }
}


// -----------------------------
// Вспомогательные функции
// -----------------------------

function random(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}


function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[char]));
}


function toast(message, type = "") {
    const container = document.getElementById("toastContainer");

    if (!container) return;

    const box = document.createElement("div");
    box.className = "toast " + type;
    box.textContent = message;

    container.appendChild(box);

    setTimeout(() => box.remove(), 3500);
}


function formatTime(ms) {
    const total = Math.max(0, Math.ceil(ms / 1000));
    const hours = Math.floor(total / 3600);
    const mins = Math.floor((total % 3600) / 60);
    const secs = total % 60;
    const mm = String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0");

    // Долгие эффекты (например, 24-часовое благословение) показываем в часах.
    return hours > 0 ? hours + ":" + mm : (String(Math.floor(total / 60)).padStart(2, "0") + ":" + String(secs).padStart(2, "0"));
}


function itemById(id) {
    return ITEMS.find(item => item.id === id);
}


function expNeeded() {
    if (state.level >= MAX_LEVEL) return 0;
    return state.level * 200;
}


function activeEffects() {
    const now = Date.now();

    state.effects = state.effects.filter(effect => effect.endAt > now);

    return state.effects;
}


// -----------------------------
// Цитаты
// -----------------------------

function showRandomQuote() {
    const quoteElement = document.getElementById("dailyQuote");

    if (!quoteElement) return;

    let previousIndex = -1;

    try {
        previousIndex = Number(
            localStorage.getItem("lastsecond_last_quote")
        );
    } catch (error) {
        // localStorage может быть недоступен — это не должно ломать сайт.
    }

    let quoteIndex = random(0, QUOTES.length - 1);

    if (QUOTES.length > 1 && quoteIndex === previousIndex) {
        quoteIndex = (
            quoteIndex + random(1, QUOTES.length - 1)
        ) % QUOTES.length;
    }

    quoteElement.textContent = "«" + QUOTES[quoteIndex] + "»";

    try {
        localStorage.setItem(
            "lastsecond_last_quote",
            String(quoteIndex)
        );
    } catch (error) {
        // игнорируем
    }
}


// -----------------------------
// Отрисовка всего сайта
// -----------------------------

function renderAll() {
    if (!state) return;

    activeEffects();

    renderHeader();
    renderTasks();
    renderPresets();
    renderNotebook();
    renderEffects();
    renderShop();
    renderThemeShop();
    if (typeof renderPremium === "function") renderPremium();
    renderInventory();
    renderProfile();
    renderTitles();
    applyAppearance();
    applyLanguage();
    onAchievementsData();
}


function renderHeader() {
    document.getElementById("sidebarName").textContent = state.name;
    document.getElementById("sidebarTitle").textContent = state.title || "—";

    document.getElementById("sidebarAvatar").textContent =
        ((typeof trText === "function" ? trText(state.name) : state.name)[0] || "П").toUpperCase();

    document.getElementById("headerCoins").textContent = state.coins;
    document.getElementById("headerLevel").textContent = state.level;

    const dateLocales = { ru:"ru-RU", uz:"uz-UZ", en:"en-US", it:"it-IT", pt:"pt-PT", tg:"tg-TJ" };
    document.getElementById("todayLabel").textContent =
        new Date().toLocaleDateString(dateLocales[state.language || "ru"] || "ru-RU", {
            weekday: "long",
            day: "numeric",
            month: "long"
        }).toUpperCase();

    const pageNames = {
        tasks: "Ежедневные задания",
        notebook: "Список заданий",
        shop: "Магазин предметов",
        inventory: "Твой инвентарь",
        achievements: "Достижения",
        profile: "Профиль героя",
        titles: "Коллекция титулов",
        settings: "Настройки",
        premium: (typeof premiumTitle === "function" ? premiumTitle() : "Лунная лавка")
    };

    document.getElementById("pageTitle").textContent =
        pageNames[currentTab] || "LastSecond";

    const percent = state.level >= MAX_LEVEL
        ? 100
        : Math.min(100, state.exp / expNeeded() * 100);

    document.getElementById("heroLevelText").textContent =
        "Уровень " + state.level;

    document.getElementById("heroExpText").textContent =
        state.level >= MAX_LEVEL
            ? "МАКСИМАЛЬНЫЙ УРОВЕНЬ · 88"
            : state.exp + " / " + expNeeded() + " EXP";

    document.getElementById("heroExpBar").style.width =
        percent + "%";

    document.getElementById("heroTitle").textContent = state.title || "—";

    // Дневной лимит заработка монет.
    const earned = state.dailyEarned || 0;

    document.getElementById("limitText").textContent =
        earned + (state.language === "en" ? " of " : state.language === "it" ? " di " : state.language === "pt" ? " de " : state.language === "uz" ? " dan " : state.language === "tg" ? " аз " : " из ") + DAILY_LIMIT;

    document.getElementById("limitBar").style.width =
        Math.min(100, earned / DAILY_LIMIT * 100) + "%";
}


// -----------------------------
// Ежедневные задания
// -----------------------------

function renderTasks() {
    document.getElementById("taskCounter").textContent =
        state.tasks.length;

    const list = document.getElementById("taskList");

    list.innerHTML = state.tasks.map(task => {
        const left = task.endAt - Date.now();

        return `
            <article class="task-card" data-task="${task.id}">
                <div class="task-top">
                    <div>
                        <h3>${escapeHTML(task.name)}</h3>
                        <span class="difficulty ${task.difficulty}">
                            ${task.difficulty === "easy" ? tr("easy") : tr("hard")}
                        </span>
                    </div>

                    <span class="timer ${left < 60000 ? "urgent" : ""}"
                          data-timer="${task.id}">
                        ${formatTime(left)}
                    </span>
                </div>

                <div class="task-meta">
                    <span>◷ ${task.duration} ${tr("minutes")}</span>
                    <span>·</span>
                    <span>${tr("rewardForCompletion")}</span>
                </div>

                <div class="task-actions">
                    <button class="complete-btn"
                            data-complete="${task.id}">
                        ✓ ${tr("complete")}
                    </button>

                    <button class="secondary-btn"
                            data-focus="${task.id}">✦ ${tr("focus")}</button>
                    <button class="secondary-btn"
                            data-cancel="${task.id}">
                        ${tr("cancel")}
                    </button>
                </div>
            </article>
        `;
    }).join("");

    document.getElementById("emptyTasks").classList.toggle(
        "hidden",
        state.tasks.length > 0
    );

    document.getElementById("openTaskForm").disabled = false;
    document.getElementById("openTaskForm").style.opacity = "1";
}


const PRESET_TEXT = {
 en: [
 ["Desk cleanup","Tidy your desk or close unnecessary browser tabs."],["Stretch without your phone","Stretch, do a light warm-up or walk around the room."],["Read a chapter or 10 pages","Read a book, article or notes without distractions."],["Quick review of words / rules","Review flashcards, formulas or key terms."],["Sort notes and tasks","Write down your main tasks and clear your mind."],["Quick room cleanup","Put things away and air out the room."],["Water and a healthy snack","Drink a glass of water and prepare a proper snack."],["Fresh air without a screen","Step outside or walk nearby without scrolling."],["Deep focus on a task","Work on an important project, lesson or task in silence."],["Full workout","Complete a strength, cardio or home workout."],["Clean and organize the whole room","Sort your wardrobe, shelves or workspace."],["Study sprint","Understand a difficult topic or solve a set of exercises."],["Coding practice / creative block","Write code, draw or build a prototype without procrastinating."],["Full digital cleanup","Organize folders and remove unnecessary files."],["A long-term step forward","Spend time on an important personal goal or portfolio."]
 ],
 uz: [
 ["Ish stolini tartibga keltirish","Stolni yig‘ishtiring yoki brauzerdagi ortiqcha sahifalarni yoping."],["Telefonsiz badantarbiya","Cho‘ziling, yengil mashq qiling yoki xonada yuring."],["Bir bob yoki 10 sahifa o‘qish","Kitob, maqola yoki konspektni chalg‘imasdan o‘qing."],["So‘zlar / qoidalarni takrorlash","Kartochkalar, formulalar yoki atamalarni takrorlang."],["Qaydlar va vazifalarni tartiblash","Asosiy ishlarni yozib, fikrlaringizni tartiblang."],["Xonani tez yig‘ishtirish","Buyumlarni joyiga qo‘ying va xonani shamollating."],["Suv va foydali yegulik","Bir stakan suv iching va foydali tamaddi tayyorlang."],["Ekransiz toza havo","Tashqariga chiqing yoki yaqin atrofda sayr qiling."],["Vazifaga chuqur diqqat","Muhim loyiha yoki dars ustida jimlikda ishlang."],["To‘liq mashg‘ulot","Kuch, kardio yoki uy mashg‘ulotini bajaring."],["Butun xonani tartibga keltirish","Shkaf, javon yoki ish joyini tartiblang."],["O‘quv sprinti","Murakkab mavzuni tushuning yoki masalalar yeching."],["Kod yozish / ijodiy mashg‘ulot","Kod yozing, rasm chizing yoki prototip yarating."],["Raqamli tozalash","Kompyuter papkalarini tartiblang va keraksiz fayllarni o‘chiring."],["Uzoq muddatli maqsad sari qadam","Muhim shaxsiy maqsad yoki portfolio ustida ishlang."]
 ],
 it: [
 ["Riordina la scrivania","Sistema la scrivania o chiudi le schede inutili."],["Stretching senza telefono","Fai stretching o cammina un po’ nella stanza."],["Leggi un capitolo o 10 pagine","Leggi un libro, un articolo o gli appunti senza distrazioni."],["Ripasso rapido di parole / regole","Ripassa schede, formule o termini."],["Organizza appunti e attività","Annota le attività principali e riordina le idee."],["Riordino veloce della stanza","Sistema gli oggetti e arieggia la stanza."],["Acqua e spuntino sano","Bevi un bicchiere d’acqua e prepara uno spuntino."],["Aria fresca senza schermo","Esci o fai una passeggiata senza scorrere il telefono."],["Concentrazione profonda","Lavora in silenzio a un progetto o a una lezione importante."],["Allenamento completo","Fai un allenamento di forza, cardio o a casa."],["Riordina tutta la stanza","Sistema armadio, scaffali o area di lavoro."],["Sprint di studio","Comprendi un argomento difficile o risolvi esercizi."],["Pratica di codice / creatività","Scrivi codice, disegna o crea un prototipo."],["Pulizia digitale completa","Organizza le cartelle ed elimina i file inutili."],["Un passo verso un obiettivo","Dedica tempo a un obiettivo personale o al portfolio."]
 ],
 pt: [
 ["Organizar a mesa","Arrume sua mesa ou feche abas desnecessárias."],["Alongamento sem celular","Alongue-se ou caminhe um pouco pelo cômodo."],["Ler um capítulo ou 10 páginas","Leia um livro, artigo ou anotações sem distrações."],["Revisão rápida de palavras / regras","Revise cartões, fórmulas ou termos."],["Organizar notas e tarefas","Anote as tarefas principais e organize as ideias."],["Arrumação rápida do quarto","Guarde os objetos e ventile o quarto."],["Água e lanche saudável","Beba água e prepare um lanche nutritivo."],["Ar fresco sem tela","Saia ou caminhe por perto sem mexer no celular."],["Foco profundo em uma tarefa","Trabalhe em silêncio em um projeto ou estudo importante."],["Treino completo","Faça um treino de força, cardio ou em casa."],["Organizar o quarto inteiro","Organize o armário, as prateleiras ou a mesa."],["Sprint de estudos","Entenda um tema difícil ou resolva exercícios."],["Prática de código / criação","Programe, desenhe ou monte um protótipo."],["Limpeza digital completa","Organize pastas e apague arquivos desnecessários."],["Um passo rumo ao futuro","Dedique tempo a uma meta pessoal ou portfólio."]
 ],
 tg: [
 ["Тоза кардани мизи корӣ","Мизро ба тартиб дароред ё ҷадвалҳои нолозимро пӯшед."],["Гармкунӣ бе телефон","Кашиш кунед ё каме дар хона роҳ гардед."],["Хондани боб ё 10 саҳифа","Китоб ё мақоларо бе парешонӣ хонед."],["Такрори калимаҳо / қоидаҳо","Кортҳо, формулаҳо ё истилоҳҳоро такрор кунед."],["Тартиб додани қайдҳо ва вазифаҳо","Корҳои асосиро нависед ва фикрҳоро тартиб диҳед."],["Тозакунии зуди ҳуҷра","Ашёро ҷамъ кунед ва ҳуҷраро ҳаво диҳед."],["Об ва хӯроки фоиданок","Як пиёла об нӯшед ва газак омода кунед."],["Ҳавои тоза бе экран","Берун бароед ё каме сайр кунед."],["Тамаркузи амиқ ба вазифа","Дар оромӣ рӯи лоиҳа ё дарси муҳим кор кунед."],["Машқи пурра","Машқи қуввагӣ, кардио ё хонагӣ кунед."],["Тартиб додани тамоми ҳуҷра","Ҷевон, рафҳо ё ҷойи корро тартиб диҳед."],["Машғулияти омӯзишӣ","Мавзӯи душворро фаҳмед ё масъалаҳо ҳал кунед."],["Машқи барномасозӣ / эҷодӣ","Код нависед, расм кашед ё намуна созед."],["Тозакунии рақамӣ","Ҷузвдонҳоро тартиб дода, файлҳои нолозимро нест кунед."],["Қадам ба сӯи ҳадафи дарозмуддат","Ба ҳадафи шахсӣ ё портфолио вақт ҷудо кунед."]
 ]
};

function presetText(task, index) {
    const lang = state?.language || "ru";
    const translated = PRESET_TEXT[lang]?.[index];
    return translated || [task.name, task.description];
}

function renderPresets() {
    const container = document.getElementById("presetTasks");
    if (!container) return;

    function presetCards(difficulty) {
        return PRESET_TASKS.map((task, index) => ({ task, index }))
            .filter(item => item.task.difficulty === difficulty)
            .map(({ task, index }) => {
                const localized = presetText(task, index);
                return `
                <article class="preset-card">
                    <div class="preset-card-top">
                        <span class="difficulty ${task.difficulty}">
                            ${task.difficulty === "easy" ? tr("easy") : tr("hard")}
                        </span>
                        <span class="preset-time">◷ ${task.duration} ${tr("minutes")}</span>
                    </div>
                    <h3>${escapeHTML(localized[0])}</h3>
                    <p>${escapeHTML(localized[1])}</p>
                    <button class="secondary-btn" type="button" data-preset="${index}">${tr("choose")}</button>
                </article>
            `;
            }).join("");
    }

    container.innerHTML = `
        <section class="preset-group">
            <div class="preset-category-title">${tr("easyTasks")}</div>
            <div class="preset-grid">${presetCards("easy")}</div>
        </section>
        <section class="preset-group">
            <div class="preset-category-title">${tr("hardTasks")}</div>
            <div class="preset-grid">${presetCards("hard")}</div>
        </section>
    `;
}


async function startTask(name, difficulty, duration) {
    const result = await runAction("start_task", {
        name: name,
        difficulty: difficulty,
        duration: duration
    });

    if (result) {
        toast("Задание началось. Удачи!", "success");
    }
}


async function completeTask(id) {
    try {
        const result = await api("complete_task", {
            id: id
        });

        renderAll();

        const reward = result.reward;

        document.getElementById("rewardCoins").textContent =
            reward.coins;

        document.getElementById("rewardExp").textContent =
            reward.exp;

        let breakdown =
            `Базовая награда: ${reward.baseCoins} монет и ${reward.baseExp} EXP.` +
            `<br>Бонус монет: +${reward.coinBonus}%.` +
            ` Бонус EXP: +${reward.expBonus}%.`;

        if (reward.doubleUsed) {
            breakdown += "<br>Свиток удвоения: ×2 к итоговой награде.";
        }

        if (reward.coinsBeforeLimit > reward.coins) {
            breakdown += "<br>Достигнут дневной лимит монет. " +
                "Остальная награда монетами не начислена.";
        }

        if (reward.levels > 0) {
            breakdown +=
                `<br><strong style="color:#e8c56f">` +
                `Новый уровень! Теперь уровень ${state.level}.` +
                `</strong>`;
        }

        document.getElementById("rewardBreakdown").innerHTML =
            breakdown;

        document.getElementById("rewardModal").classList.remove("hidden");

        if (reward.levels > 0) {
            toast("Новый уровень! Открыто звание: " + state.title, "success");
        }

    } catch (error) {
        toast(error.message, "error");
        await loadState();
    }
}


async function removeTask(id) {
    await runAction("cancel_task", {
        id: id
    }, "Задание отменено.");
}


// -----------------------------
// Список заданий — блокнот
// -----------------------------

function renderNotebook() {
    const list = document.getElementById("notebookTaskList");
    const empty = document.getElementById("emptyNotebook");

    if (!list || !empty) return;

    const tasks = state.notebookTasks || [];

    const filtered = tasks.filter(task =>
        notebookFilter === "all" || task.status === notebookFilter
    );

    const statusNames = {
        done: "✓ Сделано",
        in_progress: "◷ В процессе",
        not_done: "✕ Не сделано"
    };

    const cardHTML = task => `
        <article class="task-card notebook-card">
            <div class="task-top">
                <div>
                    <h3>${escapeHTML(task.name)}</h3>
                    <span class="notebook-status ${task.status}">
                        ${statusNames[task.status] || "Не сделано"}
                    </span>
                </div>
            </div>

            <div class="notebook-goal">
                <strong>Цель:</strong>
                <p>${escapeHTML(task.goal)}</p>
            </div>

            ${task.description ? `
                <div class="notebook-description">
                    <strong>Описание:</strong>
                    <p>${escapeHTML(task.description)}</p>
                </div>
            ` : ""}

            <div class="notebook-review">
                <strong>Review:</strong>
                <p>${task.review
                    ? escapeHTML(task.review)
                    : "Пока нет записей о результатах."}</p>
            </div>

            <div class="notebook-status-buttons">
                <button class="secondary-btn"
                        data-notebook-status="not_done"
                        data-id="${task.id}">
                    ✕ Не сделано
                </button>

                <button class="secondary-btn"
                        data-notebook-status="in_progress"
                        data-id="${task.id}">
                    ◷ В процессе
                </button>

                <button class="secondary-btn"
                        data-notebook-status="done"
                        data-id="${task.id}">
                    ✓ Сделано
                </button>
            </div>

            <div class="task-actions">
                <button class="primary-btn"
                        data-notebook-review="${task.id}">
                    Review
                </button>

                <button class="secondary-btn"
                        data-notebook-edit="${task.id}">
                    Изменить
                </button>

                <button class="secondary-btn"
                        data-notebook-delete="${task.id}">
                    Удалить
                </button>
            </div>
        </article>
    `;

    // Записи раскладываются по страницам: 2 записи на страницу, 2 страницы на разворот.
    const perSpread = TASKS_PER_PAGE * 2;
    const spreads = Math.max(1, Math.ceil(filtered.length / perSpread));

    notebookSpread = Math.max(0, Math.min(notebookSpread, spreads - 1));

    const start = notebookSpread * perSpread;
    const left = filtered.slice(start, start + TASKS_PER_PAGE);
    const right = filtered.slice(start + TASKS_PER_PAGE, start + perSpread);

    list.innerHTML =
        '<div class="notebook-page notebook-page-left">' +
        left.map(cardHTML).join("") +
        '</div>' +
        '<div class="notebook-page notebook-page-right">' +
        right.map(cardHTML).join("") +
        '</div>';

    document.getElementById("pageNumLeft").textContent =
        notebookSpread * 2 + 1;

    document.getElementById("pageNumRight").textContent =
        notebookSpread * 2 + 2;

    document.getElementById("notebookSpreadLabel").textContent =
        "Разворот " + (notebookSpread + 1) + " из " + spreads;

    document.getElementById("notebookPrev").disabled = notebookSpread === 0;
    document.getElementById("notebookNext").disabled =
        notebookSpread >= spreads - 1;

    empty.classList.toggle("hidden", tasks.length > 0);

    document.getElementById("notebookBook").classList.toggle(
        "hidden",
        tasks.length === 0
    );

    document.getElementById("notebookNav").classList.toggle(
        "hidden",
        tasks.length === 0
    );

    if (tasks.length > 0 && filtered.length === 0) {
        list.querySelector(".notebook-page-left").innerHTML = `
            <p class="notebook-none">В этой категории пока нет заданий.</p>
        `;
    }

    document.querySelectorAll("[data-notebook-filter]").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.notebookFilter === notebookFilter
        );
    });
}


function showNotebookForm(task = null) {
    const form = document.getElementById("notebookForm");

    editingNotebookTaskId = task ? task.id : null;

    document.getElementById("notebookFormTitle").textContent =
        task ? "Редактирование задания" : "Новое задание";

    document.getElementById("notebookName").value =
        task ? task.name : "";

    document.getElementById("notebookGoal").value =
        task ? task.goal : "";

    document.getElementById("notebookDescription").value =
        task ? task.description : "";

    form.classList.remove("hidden");
}


function hideNotebookForm() {
    document.getElementById("notebookForm").classList.add("hidden");
    document.getElementById("createNotebookForm").reset();

    editingNotebookTaskId = null;
}


async function saveNotebookTask(event) {
    event.preventDefault();

    const name = document.getElementById("notebookName").value.trim();
    const goal = document.getElementById("notebookGoal").value.trim();
    const description = document.getElementById("notebookDescription").value.trim();

    if (!name || !goal) {
        toast("Заполни название и цель задания.", "error");
        return;
    }

    const data = {
        name: name,
        goal: goal,
        description: description
    };

    let result;

    if (editingNotebookTaskId !== null) {
        result = await runAction("update_notebook_task", {
            id: editingNotebookTaskId,
            ...data
        }, "Задание обновлено.");

    } else {
        notebookSpread = 9999;   // после создания открываем последнюю страницу

        result = await runAction("create_notebook_task", data,
            "Новое задание добавлено.");
    }

    if (result) {
        hideNotebookForm();
    }
}


async function setNotebookStatus(id, status) {
    const messages = {
        done: "Задание отмечено как выполненное.",
        in_progress: "Задание отмечено как выполняемое.",
        not_done: "Задание отмечено как невыполненное."
    };

    await runAction("set_notebook_status", {
        id: id,
        status: status
    }, messages[status]);
}


function openNotebookReview(id) {
    const task = (state.notebookTasks || []).find(
        item => String(item.id) === String(id)
    );

    if (!task) return;

    reviewingNotebookTaskId = task.id;

    document.getElementById("reviewTaskName").textContent =
        task.name;

    document.getElementById("reviewText").value =
        task.review || "";

    document.getElementById("reviewModal").classList.remove("hidden");
}


function closeNotebookReview() {
    document.getElementById("reviewModal").classList.add("hidden");
    reviewingNotebookTaskId = null;
}


async function saveNotebookReview() {
    if (reviewingNotebookTaskId === null) return;

    const review = document.getElementById("reviewText").value.trim();

    const result = await runAction("save_notebook_review", {
        id: reviewingNotebookTaskId,
        review: review
    }, "Review сохранён.");

    if (result) {
        closeNotebookReview();
    }
}


async function deleteNotebookTask(id) {
    if (!confirm(typeof trText === "function" ? trText("Ты действительно хочешь удалить это задание?") : "Ты действительно хочешь удалить это задание?")) {
        return;
    }

    await runAction("delete_notebook_task", {
        id: id
    }, "Задание удалено.");
}


// -----------------------------
// Эффекты
// -----------------------------

function renderEffects() {
    const target = document.getElementById("activeEffects");
    const effects = activeEffects();

    if (!effects.length) {
        target.innerHTML =
            `<div class="muted-card" id="noEffectsText">${escapeHTML(tr("noEffects"))}</div>`;
        return;
    }

    target.innerHTML = effects.map(effect => `
        <div class="effect-card">
            <strong>${escapeHTML(effect.name)}</strong>
            <span>${tr("remaining")} ${formatTime(effect.endAt - Date.now())}</span>
        </div>
    `).join("");
}


// -----------------------------
// Магазин
// -----------------------------

const THEME_NAMES = {
 en:["Ocean","Emerald","Neon Night","Ancient Scroll","Emerald Forest","Northern Lights","Midnight","Lavender Dream"],
 uz:["Okean","Zumrad","Neon tun","Qadimiy qo‘lyozma","Zumrad o‘rmon","Shimol yog‘dusi","Yarim tun","Lavanda orzusi"],
 it:["Oceano","Smeraldo","Notte al neon","Antico manoscritto","Foresta di smeraldo","Aurora boreale","Mezzanotte","Sogno di lavanda"],
 pt:["Oceano","Esmeralda","Noite Neon","Pergaminho Antigo","Floresta Esmeralda","Aurora Boreal","Meia-noite","Sonho de Lavanda"],
 tg:["Уқёнус","Зумуррад","Шаби неонӣ","Дастнависи қадимӣ","Ҷангали зумуррадӣ","Шафақи шимолӣ","Нимашаб","Орзуи лаванда"]
};
const THEME_DESCS = {
 en:["Calm blue and turquoise tones.","Green and mint shades.","Violet and electric blue tones.","Warm parchment, bronze and mystery.","Deep greens and natural calm.","Cool turquoise and sky gradients.","Graphite interface with silver accents.","Soft lilac and lavender tones."],
 uz:["Moviy va feruza ranglar.","Yashil va yalpiz ranglari.","Binafsha va elektr ko‘k ranglar.","Iliq pergament, bronza va sirli muhit.","Chuqur yashil ranglar va tabiat osoyishtaligi.","Sovuq feruza va osmon ranglari.","Kumush aksentli grafit interfeys.","Mayin binafsha va lavanda ranglari."],
 it:["Toni blu e turchese.","Toni verdi e menta.","Toni viola e blu elettrico.","Pergamena calda, bronzo e mistero.","Verdi profondi e calma naturale.","Sfumature turchesi e celesti.","Interfaccia grafite con accenti argento.","Toni lilla e lavanda delicati."],
 pt:["Tons azuis e turquesa.","Tons verdes e menta.","Tons violeta e azul elétrico.","Pergaminho quente, bronze e mistério.","Verdes profundos e tranquilidade natural.","Tons frios de turquesa e céu.","Interface grafite com detalhes prateados.","Tons suaves de lilás e lavanda."],
 tg:["Рангҳои кабуд ва фирӯзагӣ.","Рангҳои сабз ва наъноӣ.","Рангҳои бунафш ва кабуди барқӣ.","Коғази қадимӣ, биринҷӣ ва фазои асроромез.","Сабзи амиқ ва оромии табиат.","Рангҳои фирӯзагӣ ва осмонӣ.","Интерфейси графитӣ бо нуқра.","Рангҳои нарми бунафш ва лаванда."]
};

function renderThemeShop() {
    const grid = document.getElementById("themeShopGrid");
    if (!grid || !state) return;
    const owned = state.ownedThemes || ["sakura"];
    const lang = state.language || "ru";
    grid.innerHTML = THEME_ITEMS.map((item, index) => {
        const name = THEME_NAMES[lang]?.[index] || item.name;
        const desc = THEME_DESCS[lang]?.[index] || item.desc;
        const unlocked = owned.includes(item.id);
        const active = state.theme === item.id;
        return `<article class="theme-shop-card theme-${item.id}">
            <div class="theme-shop-art">${item.icon}</div>
            <div class="theme-shop-copy"><h3>${escapeHTML(name)}</h3><p>${escapeHTML(desc)}</p>
            <span class="theme-shop-price">${unlocked ? "✓ " + (active ? tr("active") : tr("owned")) : "◈ " + item.price}</span></div>
            <button class="${unlocked ? "secondary-btn" : "primary-btn"}" data-theme-buy="${item.id}" ${!unlocked && state.coins < item.price ? "disabled" : ""}>${unlocked ? (active ? tr("selected") : tr("applyTheme")) : tr("buy")}</button>
        </article>`;
    }).join("");
}

async function buyTheme(id) {
    const result = await runAction("buy_theme", { theme: id });
    if (result) {
        applyAppearance();
        renderThemeShop();
        toast("Тема оформления применена.", "success");
    }
}

function renderShop() {
    const filter = shopFilter;
    const grid = document.getElementById("shopGrid");

    const visible = ITEMS.filter(item =>
        filter === "all" || item.type === filter
    );

    grid.innerHTML = visible.map(item => `
        <article class="item-card">
            <div class="item-icon">${item.icon}</div>

            <h3>${escapeHTML(item.name)}</h3>
            <p>${escapeHTML(item.desc)}</p>

            <div class="item-bottom">
                <span class="item-price">◈ ${item.price}</span>

                <button class="primary-btn"
                        data-buy="${item.id}"
                        ${state.coins < item.price ? "disabled" : ""}>
                    ${tr("buyItem")}
                </button>
            </div>
        </article>
    `).join("");
}


async function buyItem(id) {
    const result = await runAction("buy_item", {
        id: id
    });

    if (result) {
        const item = itemById(id);
        toast("Предмет «" + item.name + "» добавлен в инвентарь.", "success");
    }
}


// -----------------------------
// Инвентарь
// -----------------------------

function renderInventory() {
    const grid = document.getElementById("inventoryGrid");

    document.getElementById("inventoryCount").textContent =
        state.inventory.length;

    document.getElementById("emptyInventory").classList.toggle(
        "hidden",
        state.inventory.length > 0
    );

    grid.innerHTML = state.inventory.map(entry => {
        const item = itemById(entry.itemId);

        if (!item) return "";

        const equipped = state.equipped.includes(entry.uid);

        let action = "";

        if (item.type === "artifact") {
            action = equipped
                ? `<button class="secondary-btn" data-unequip="${entry.uid}">${tr("unequipButton")}</button>`
                : `<button class="primary-btn" data-equip="${entry.uid}">${tr("equipButton")}</button>`;

        } else if (item.type === "chest") {
            action = `
                <button class="primary-btn" data-open-chest="${entry.uid}">
                    ${tr("openButton")}
                </button>
            `;

        } else {
            action = `
                <button class="primary-btn" data-use="${entry.uid}">
                    ${tr("useButton")}
                </button>
            `;
        }

        return `
            <article class="item-card inventory-card">
                <div class="item-icon">${item.icon}</div>
                <h3>${escapeHTML(item.name)}</h3>
                <p>${escapeHTML(item.desc)}</p>

                <div class="item-bottom">
                    <span class="item-price">
                        ${equipped ? tr("equipped") : tr("available")}
                    </span>

                    ${action}
                </div>
            </article>
        `;
    }).join("");

    [0, 1, 2].forEach(index => {
        const uid = state.equipped[index];

        const entry = uid
            ? state.inventory.find(item => item.uid === uid)
            : null;

        const item = entry ? itemById(entry.itemId) : null;

        document.getElementById(
            ["slotOne", "slotTwo", "slotThree"][index]
        ).textContent = item ? item.name : "Пусто";
    });
}


async function useItem(uid) {
    const entry = state.inventory.find(item => item.uid === uid);

    if (!entry) return;

    const item = itemById(entry.itemId);

    if (item.id === "hourglass" && state.tasks.length === 0) {
        toast("Сначала начни задание, чтобы применить песочные часы.", "error");
        return;
    }

    const result = await runAction("use_item", {
        uid: uid
    });

    if (!result) return;

    if (item.type === "potion") {
        toast(item.name + " активировано на 30 минут.", "success");

    } else if (item.id === "double") {
        toast("Свиток удвоения сработает при следующем задании.", "success");

    } else if (item.id === "hourglass") {
        toast("К таймеру задания добавлено 10 минут.", "success");
    }
}


async function equipItem(uid) {
    await runAction("equip_item", {
        uid: uid
    }, "Артефакт экипирован.");
}


async function unequipItem(uid) {
    await runAction("unequip_item", {
        uid: uid
    }, "Артефакт снят.");
}


// -----------------------------
// Сундуки
// -----------------------------

async function openChest(uid) {
    try {
        const result = await api("open_chest", {
            uid: uid
        });

        renderAll();

        const chest = result.chestResult;
        let text = "";

        if (chest.type === "coins") {
            text = chest.amount > 0
                ? `<strong style="color:#e8b85d">◈ +${chest.amount} монет</strong>`
                : "Дневной лимит монет уже достигнут.";

        } else if (chest.type === "exp") {
            text = `<strong style="color:#b7aaff">✧ +${chest.amount} EXP</strong>`;

            if (chest.levels > 0) {
                text += `<br>Новый уровень: ${state.level}! Звание: ${state.title}`;
            }

        } else if (chest.type === "item") {
            text = `${chest.item.icon} <strong>${escapeHTML(chest.item.name)}</strong>`;

        } else if (chest.type === "artifact") {
            text = `${chest.item.icon} <strong style="color:#d4a8ff">` +
                `Редкий артефакт: ${escapeHTML(chest.item.name)}</strong>`;
        }

        document.getElementById("chestResult").innerHTML = text;
        document.getElementById("chestModal").classList.remove("hidden");

    } catch (error) {
        toast(error.message, "error");
        await loadState();
    }
}


// -----------------------------
// Профиль
// -----------------------------

function renderProfile() {
    document.getElementById("profileName").textContent = state.name;
    document.getElementById("profileTitle").textContent = state.title || "—";

    document.getElementById("profileAvatar").textContent =
        ((typeof trText === "function" ? trText(state.name) : state.name)[0] || "П").toUpperCase();

    document.getElementById("profileLevel").textContent = state.level;
    document.getElementById("profileCoins").textContent = state.coins;
    document.getElementById("profileTotalExp").textContent = state.totalExp;
    document.getElementById("profileCompleted").textContent = state.completed;

    document.getElementById("profileTitles").textContent =
        state.unlockedTitles.length;

    document.getElementById("profileExpText").textContent =
        state.level >= MAX_LEVEL
            ? "МАКСИМАЛЬНЫЙ УРОВЕНЬ · 88"
            : state.exp + " / " + expNeeded() + " EXP";

    document.getElementById("profileExpBar").style.width =
        (state.level >= MAX_LEVEL
            ? 100
            : Math.min(100, state.exp / expNeeded() * 100)) + "%";
}


async function saveName() {
    const value = document.getElementById("nameInput").value.trim();

    if (!value) {
        toast("Имя не должно быть пустым.", "error");
        return;
    }

    const result = await runAction("set_name", {
        name: value
    });

    if (result) {
        document.getElementById("nameInput").value = "";
        toast("Имя героя обновлено.", "success");
    }
}


// -----------------------------
// Звания
// -----------------------------

function renderTitles() {
    document.getElementById("titlesGrid").innerHTML =
        TITLES.map((title, index) => {
            const requiredLevel = TITLE_LEVELS[index];
            const unlocked = state.unlockedTitles.includes(title);
            const equipped = state.title === title;

            return `
                <article class="title-card ${unlocked ? "" : "locked"} ${equipped ? "equipped" : ""}">
                    <span class="title-level">УР. ${requiredLevel}</span>

                    <div class="title-icon">
                        ${unlocked ? "♛" : "🔒"}
                    </div>

                    <h3>${title}</h3>

                    <p>
                        ${unlocked
                            ? (equipped ? tr("titleEquipped") : tr("titleOpened"))
                            : tr("reachLevel").replace("{level}", requiredLevel)}
                    </p>

                    ${unlocked
                        ? `<button class="${equipped ? "secondary-btn" : "primary-btn"}"
                                   data-title="${escapeHTML(title)}">
                                ${equipped ? tr("removeTitle") : tr("wearTitle")}
                           </button>`
                        : ""}
                </article>
            `;
        }).join("");
}


async function setTitle(title) {
    const result = await runAction("set_title", {
        title: title
    });

    if (result) {
        toast(
            state.title === title
                ? "Титул «" + title + "» надет."
                : "Титул снят.",
            "success"
        );
    }
}


// -----------------------------
// Внешний вид
// -----------------------------

function applyAppearance() {
    const themeNames = ["sakura", "ocean", "emerald", "sunset", "neon", "scroll", "forest", "aurora", "midnight", "lavender"];
    if (!themeNames.includes(state.theme)) state.theme = "sakura";
    if (!(state.ownedThemes || ["sakura"]).includes(state.theme)) state.theme = "sakura";
    document.body.dataset.theme = state.theme;

    const fonts = {
        modern: 'Arial, Helvetica, sans-serif', classic: 'Georgia, "Times New Roman", serif',
        rounded: '"Trebuchet MS", Arial, sans-serif', clean: 'Verdana, Geneva, sans-serif',
        mono: '"Courier New", monospace', system: 'system-ui, sans-serif',
        dm: '"DM Sans", Arial, sans-serif', manrope: 'Manrope, Arial, sans-serif',
        lato: 'Lato, Arial, sans-serif', verdana: 'Verdana, Geneva, sans-serif',
        tahoma: 'Tahoma, Geneva, sans-serif', palatino: '"Palatino Linotype", Palatino, serif',
        garamond: 'Garamond, "Times New Roman", serif', impact: 'Impact, Haettenschweiler, sans-serif',
        consolas: 'Consolas, "Courier New", monospace'
    };
    if (!fonts[state.font]) state.font = "modern";
    document.documentElement.style.setProperty("--site-font", fonts[state.font]);
    document.querySelectorAll('input[name="themeChoice"]').forEach(input => input.checked = input.value === state.theme);
    const fontChoice = document.getElementById("fontChoice");
    if (fontChoice) fontChoice.value = state.font;
    const sample = document.getElementById("fontSample");
    if (sample) sample.style.fontFamily = fonts[state.font];
    const languageChoice = document.getElementById("languageChoice");
    if (languageChoice) languageChoice.value = state.language || "ru";
    const ownedThemeChoice = document.getElementById("ownedThemeChoice");
    if (ownedThemeChoice) {
        const themeLabels = {
            ru:{sakura:"Сакура",ocean:"Океан",emerald:"Изумруд",sunset:"Закат",neon:"Неоновая ночь",scroll:"Древний свиток",forest:"Изумрудный лес",aurora:"Северное сияние",midnight:"Полночь",lavender:"Лавандовый сон"},
            en:{sakura:"Sakura",ocean:"Ocean",emerald:"Emerald",sunset:"Sunset",neon:"Neon Night",scroll:"Ancient Scroll",forest:"Emerald Forest",aurora:"Northern Lights",midnight:"Midnight",lavender:"Lavender Dream"},
            uz:{sakura:"Sakura",ocean:"Okean",emerald:"Zumrad",sunset:"Quyosh botishi",neon:"Neon tun",scroll:"Qadimiy qo‘lyozma",forest:"Zumrad o‘rmon",aurora:"Shimol yog‘dusi",midnight:"Yarim tun",lavender:"Lavanda orzusi"},
            it:{sakura:"Sakura",ocean:"Oceano",emerald:"Smeraldo",sunset:"Tramonto",neon:"Notte al neon",scroll:"Antico manoscritto",forest:"Foresta di smeraldo",aurora:"Aurora boreale",midnight:"Mezzanotte",lavender:"Sogno di lavanda"},
            pt:{sakura:"Sakura",ocean:"Oceano",emerald:"Esmeralda",sunset:"Pôr do sol",neon:"Noite Neon",scroll:"Pergaminho Antigo",forest:"Floresta Esmeralda",aurora:"Aurora Boreal",midnight:"Meia-noite",lavender:"Sonho de Lavanda"},
            tg:{sakura:"Сакура",ocean:"Уқёнус",emerald:"Зумуррад",sunset:"Ғуруби офтоб",neon:"Шаби неонӣ",scroll:"Дастнависи қадимӣ",forest:"Ҷангали зумуррадӣ",aurora:"Шафақи шимолӣ",midnight:"Нимашаб",lavender:"Орзуи лаванда"}
        };
        const labels = themeLabels[state.language || "ru"] || themeLabels.ru;
        ownedThemeChoice.innerHTML = (state.ownedThemes || ["sakura"]).map(id => `<option value="${id}">${labels[id] || id}</option>`).join("");
        ownedThemeChoice.value = state.theme;
    }
}

function setWithin(parent, selector, value) { const element = parent.querySelector(selector); if (element && value) element.textContent = value; }

function applyLanguage() {
    if (!state) return;
    const lang = state.language || "ru";
    setTimeout(() => { if (typeof translateDOM === "function") translateDOM(); }, 0);
    document.documentElement.lang = lang;
    // Missing translations always fall back to Russian instead of leaving
    // text from the previously selected language on the screen.
    const dict = Object.assign({}, LANGUAGES.ru, LANGUAGES[lang] || {});
    const navKeys = { tasks:"navTasks", notebook:"navNotebook", shop:"navShop", inventory:"navInventory", achievements:"navAchievements", profile:"navProfile", titles:"navTitles", settings:"navSettings" };
    document.querySelectorAll(".nav-link").forEach(button => {
        const label = dict[navKeys[button.dataset.tab]];
        if (!label) return;
        const icon = button.querySelector("span");
        const count = button.querySelector("i");
        button.childNodes.forEach(node => { if (node.nodeType === Node.TEXT_NODE) node.textContent = " " + label + " "; });
        if (!button.childNodes.length || !Array.from(button.childNodes).some(n => n.nodeType === Node.TEXT_NODE)) button.append(" " + label);
        if (count) button.append(count);
    });
    const pageKey = { tasks:"tasksTitle", notebook:"notebookTitle", shop:"shopTitle", inventory:"inventoryTitle", achievements:"achievementsTitle", profile:"profileTitle", titles:"titlesTitle", settings:"settingsTitle" };
    const page = document.getElementById("pageTitle");
    if (page) page.textContent = (currentTab === "premium" && typeof premiumTitle === "function")
        ? premiumTitle()
        : (dict[pageKey[currentTab]] || dict.tasksTitle);
    const presetSummary = document.querySelector(".preset-panel summary strong");
    const presetHint = document.querySelector(".preset-panel summary small");
    if (presetSummary) presetSummary.textContent = dict.choosePreset;
    if (presetHint) presetHint.textContent = dict.presetHint;
    const presetTitles = document.querySelectorAll(".preset-category-title");
    if (presetTitles[0]) presetTitles[0].textContent = dict.easyTasks;
    if (presetTitles[1]) presetTitles[1].textContent = dict.hardTasks;
    document.querySelectorAll("[data-preset]").forEach(b => b.textContent = dict.choose);
    const focusExit = document.getElementById("exitFocus");
    if (focusExit) focusExit.textContent = dict.exitFocus;
    const focusSoundLabel = document.querySelector("label[for='focusSound']");
    if (focusSoundLabel) focusSoundLabel.textContent = dict.sound;
    const soundSelect = document.getElementById("focusSound");
    if (soundSelect) ["rain", "fire", "lofi", "clock", "off"].forEach((key, index) => { if (soundSelect.options[index]) soundSelect.options[index].textContent = dict[key] || LANGUAGES.ru[key]; });
    const focusCaption = document.querySelector(".focus-caption");
    if (focusCaption) focusCaption.textContent = dict.focusCaption;
    const focusSubtitle = document.querySelector(".focus-subtitle");
    if (focusSubtitle) focusSubtitle.textContent = dict.focusQuote;
    const taskFormTitle = document.querySelector("#taskForm .form-heading h3");
    if (taskFormTitle && lang !== "ru") taskFormTitle.textContent = dict.newTask.replace("＋ ", "");
    const taskNameLabel = document.querySelector("#createTaskForm label");
    if (taskNameLabel) taskNameLabel.childNodes[0].textContent = dict.taskName;
    const difficultyLabel = document.querySelectorAll("#createTaskForm .form-grid label")[0];
    const durationLabel = document.querySelectorAll("#createTaskForm .form-grid label")[1];
    if (difficultyLabel) difficultyLabel.childNodes[0].textContent = dict.difficulty;
    if (durationLabel) durationLabel.childNodes[0].textContent = dict.duration;
    const difficultySelect = document.getElementById("taskDifficulty");
    if (difficultySelect && difficultySelect.options.length >= 2) {
        difficultySelect.options[0].textContent = dict.easy;
        difficultySelect.options[1].textContent = dict.hard;
    }
    const submitTask = document.querySelector("#createTaskForm button[type='submit']");
    if (submitTask) submitTask.textContent = dict.startTask;
    const cancelTask = document.getElementById("cancelTask");
    if (cancelTask) cancelTask.textContent = dict.cancel;
    const newTaskButton = document.getElementById("openTaskForm");
    if (newTaskButton) newTaskButton.textContent = dict.newTask;
    const set = (selector, value) => { const el = document.querySelector(selector); if (el && value !== undefined && value !== null) el.textContent = value; };
    const dailyPlanLabel = document.querySelector("#tab-tasks .section-heading .eyebrow");
    if (dailyPlanLabel) dailyPlanLabel.remove();
    const tasksHeading = document.querySelector("#tab-tasks .section-heading h2");
    if (tasksHeading && tasksHeading.firstChild) tasksHeading.firstChild.textContent = dict.yourTasks + " ";
    set("#coinLimitLabel", dict.coinLimit || LANGUAGES.ru.coinLimit);
    set("#taskForm .form-heading h3", dict.newTaskTitle);
    set("#taskForm .form-heading p", dict.chooseChallenge);
    set("#emptyTasks h3", dict.emptyTaskTitle);
    set("#emptyTasks p", dict.emptyTaskDesc);
    set("#activeEffectsTitle", dict.activeEffects || LANGUAGES.ru.activeEffects);
    set("#noEffectsText", dict.noEffects || LANGUAGES.ru.noEffects);
    set("#tab-shop .section-intro .eyebrow", dict.tradeGuild);
    set("#tab-shop .section-intro > p:last-child", dict.shopDesc);
    set("#tab-shop .theme-shop-heading .eyebrow", dict.themeCollection);
    set("#tab-shop .theme-shop-note", dict.themeBuyHint);
    set("#tab-settings .section-intro .eyebrow", dict.appearance);
    set("#tab-settings .section-intro h2", dict.settingsTitleText);
    set("#tab-settings .section-intro > p:last-child", dict.appearanceDesc);
    const settingsGroups = document.querySelectorAll("#tab-settings .settings-group");
    if (settingsGroups[0]) { setWithin(settingsGroups[0], "h3", dict.colorTheme); setWithin(settingsGroups[0], "p", dict.colorThemeDesc); }
    if (settingsGroups[1]) { setWithin(settingsGroups[1], "h3", dict.language); }
    if (settingsGroups[2]) { setWithin(settingsGroups[2], "h3", dict.themeTitle); setWithin(settingsGroups[2], "p", dict.themeDesc); }
    if (settingsGroups[3]) { setWithin(settingsGroups[3], "h3", dict.fontTitle); setWithin(settingsGroups[3], "p", dict.fontDesc); }
    const baseThemeLabels = {
        ru:[["Сакура","Розовый · золото"],["Закат","Оранжевый · янтарь"]],
        en:[["Sakura","Pink · gold"],["Sunset","Orange · amber"]],
        uz:[["Sakura","Pushti · oltin"],["Quyosh botishi","To‘q sariq · qahrabo"]],
        it:[["Sakura","Rosa · oro"],["Tramonto","Arancione · ambra"]],
        pt:[["Sakura","Rosa · dourado"],["Pôr do sol","Laranja · âmbar"]],
        tg:[["Сакура","Гулобӣ · тиллоӣ"],["Ғуруби офтоб","Норанҷӣ · қаҳрабо"]]
    };
    document.querySelectorAll(".theme-option").forEach((option,index)=>{
        const pair = (baseThemeLabels[lang] || baseThemeLabels.ru)[index];
        if (pair) { const strong=option.querySelector("strong"); const small=option.querySelector("small"); if(strong)strong.textContent=pair[0]; if(small)small.textContent=pair[1]; }
    });
    const soundToggle = document.getElementById("focusSoundToggle");
    if (soundToggle && !FOCUS_SOUND.active) soundToggle.textContent = dict.soundOff;
    set("#tab-notebook .section-intro .eyebrow", dict.notebookIntro);
    set("#tab-notebook .section-intro > p:last-child", dict.notebookDesc);
    set("#tab-notebook .section-heading h2", dict.myNotebook);
    set("#tab-inventory .section-intro .eyebrow", dict.inventoryIntro);
    set("#tab-inventory .section-intro > p:last-child", dict.inventoryDesc);
    set("#emptyInventory h3", dict.emptyInventory);
    const inventoryOpen = document.querySelector("#emptyInventory [data-go='shop']");
    if (inventoryOpen) inventoryOpen.textContent = dict.openShop;
    set("#tab-profile .section-intro .eyebrow", dict.profileIntro);
    set("#tab-profile .section-intro > p:last-child", dict.profileDesc);
    set("#tab-titles .section-intro .eyebrow", dict.titlesIntro);
    set("#tab-titles .section-intro > p:last-child", dict.titlesDesc);
    const languageLabel = document.querySelector("label[for='languageChoice']");
    if (languageLabel) languageLabel.textContent = dict.language;
    const activeThemeLabel = document.querySelector("label[for='ownedThemeChoice']");
    if (activeThemeLabel) activeThemeLabel.textContent = dict.activeThemeLabel;
    const fontLabel = document.querySelector("label[for='fontChoice']");
    if (fontLabel) fontLabel.textContent = dict.fontLabel;
    const resetButton = document.getElementById("resetAppearance");
    if (resetButton) resetButton.textContent = dict.resetAppearance;
    const fontOptions = {
        ru:["Современный — Arial","Классический — Georgia","Скруглённый — Trebuchet MS","Чистый — Verdana","Моноширинный — Courier New","Системный шрифт","DM Sans","Manrope","Lato","Verdana","Tahoma","Palatino — книжный","Garamond — классический","Impact — выразительный","Consolas — технический"],
        en:["Modern — Arial","Classic — Georgia","Rounded — Trebuchet MS","Clean — Verdana","Mono — Courier New","System font","DM Sans","Manrope","Lato","Verdana","Tahoma","Palatino — book style","Garamond — classic","Impact — bold","Consolas — technical"],
        uz:["Zamonaviy — Arial","Klassik — Georgia","Yumaloq — Trebuchet MS","Sodda — Verdana","Monospace — Courier New","Tizim shrifti","DM Sans","Manrope","Lato","Verdana","Tahoma","Palatino — kitob uslubi","Garamond — klassik","Impact — yorqin","Consolas — texnik"],
        it:["Moderno — Arial","Classico — Georgia","Arrotondato — Trebuchet MS","Pulito — Verdana","Monospazio — Courier New","Carattere di sistema","DM Sans","Manrope","Lato","Verdana","Tahoma","Palatino — stile libro","Garamond — classico","Impact — marcato","Consolas — tecnico"],
        pt:["Moderno — Arial","Clássico — Georgia","Arredondado — Trebuchet MS","Limpo — Verdana","Monoespaçado — Courier New","Fonte do sistema","DM Sans","Manrope","Lato","Verdana","Tahoma","Palatino — estilo livro","Garamond — clássico","Impact — forte","Consolas — técnico"],
        tg:["Муосир — Arial","Классикӣ — Georgia","Ҳамвор — Trebuchet MS","Сода — Verdana","Якпаҳно — Courier New","Ҳуруфи система","DM Sans","Manrope","Lato","Verdana","Tahoma","Palatino — услуби китобӣ","Garamond — классикӣ","Impact — равшан","Consolas — техникӣ"]
    };
    const fontSample = document.getElementById("fontSample");
    if (fontSample) fontSample.textContent = dict.fontSample;
    const fontSelect = document.getElementById("fontChoice");
    if (fontSelect) (fontOptions[lang] || fontOptions.ru).forEach((label, index) => {
        if (fontSelect.options[index]) fontSelect.options[index].textContent = label;
    });
    const placeholders = {
        taskName: {ru:"Например, прочитать 10 страниц",en:"For example, read 10 pages",uz:"Masalan, 10 sahifa o‘qish",it:"Ad esempio, leggere 10 pagine",pt:"Por exemplo, ler 10 páginas",tg:"Масалан, 10 саҳифа хондан"},
        notebookName: {ru:"Например, изучить Python",en:"For example, learn Python",uz:"Masalan, Python o‘rganish",it:"Ad esempio, imparare Python",pt:"Por exemplo, aprender Python",tg:"Масалан, Python омӯзед"},
        notebookGoal: {ru:"Например, изучить циклы и функции",en:"For example, learn loops and functions",uz:"Masalan, sikl va funksiyalarni o‘rganish",it:"Ad esempio, studiare cicli e funzioni",pt:"Por exemplo, estudar loops e funções",tg:"Масалан, даврҳо ва функсияҳоро омӯзед"},
        notebookDescription: {ru:"Подробно опиши, что нужно сделать...",en:"Describe in detail what needs to be done...",uz:"Nima qilish kerakligini batafsil yozing...",it:"Descrivi in dettaglio cosa bisogna fare...",pt:"Descreva em detalhes o que precisa ser feito...",tg:"Муфассал нависед, ки чӣ бояд кард..."},
        reviewText: {ru:"Опиши свои результаты, достижения и то, что осталось...",en:"Describe your results, achievements and what remains...",uz:"Natijalar, yutuqlar va qolgan ishlarni yozing...",it:"Descrivi risultati, progressi e ciò che resta...",pt:"Descreva seus resultados, conquistas e o que falta...",tg:"Натиҷаҳо, дастовардҳо ва корҳои боқимондаро нависед..."},
        nameInput: {ru:"Имя героя",en:"Hero name",uz:"Qahramon ismi",it:"Nome dell’eroe",pt:"Nome do herói",tg:"Номи қаҳрамон"}
    };
    Object.entries(placeholders).forEach(([id, values]) => { const input=document.getElementById(id); if(input) input.placeholder=values[lang] || values.ru; });
    if (settingsGroups[1]) setWithin(settingsGroups[1], "p", dict.languageDesc);
    const notebookFilters = document.querySelectorAll("#notebookFilters .filter-btn");
    [dict.allFilter,dict.notDone,dict.inProgress,dict.done].forEach((v,i)=>{if(notebookFilters[i])notebookFilters[i].textContent=v;});
    const shopFilters = document.querySelectorAll("#shopFilters .filter-btn");
    [dict.allItems,dict.potions,dict.artifacts,dict.chests,dict.boosts].forEach((v,i)=>{if(shopFilters[i])shopFilters[i].textContent=v;});
    set("#todayLabel", dict.heroEyebrow);
    set("#tab-tasks .tag", dict.heroTag);
    const heroLines = document.querySelectorAll("#tab-tasks .hero-copy h2");
    if (heroLines[0]) heroLines[0].innerHTML = `${dict.heroLine1}<br><em>${dict.heroLine2}</em>`;
    const coinSmall = document.querySelector(".currency small"); if (coinSmall) coinSmall.textContent = dict.coinLabel;
    const levelShort = document.querySelector(".level-pill span"); if (levelShort) levelShort.textContent = dict.levelShort;
    const notebookLabels = document.querySelectorAll("#createNotebookForm label");
    if (notebookLabels[0]) notebookLabels[0].childNodes[0].textContent = dict.notebookNameLabel;
    if (notebookLabels[1]) notebookLabels[1].childNodes[0].textContent = dict.notebookGoalLabel;
    if (notebookLabels[2]) notebookLabels[2].childNodes[0].textContent = dict.descriptionLabel;
    const notebookSave = document.querySelector("#createNotebookForm button[type='submit']"); if (notebookSave) notebookSave.textContent = dict.notebookSave;
    const reviewLabel = document.querySelector("#reviewModal label"); if (reviewLabel) reviewLabel.childNodes[0].textContent = dict.reviewQuestion;
    const reviewSave = document.getElementById("saveReview"); if (reviewSave) reviewSave.textContent = dict.reviewSave;
    const slotLabels = document.querySelectorAll(".inventory-slots span"); slotLabels.forEach((el,i)=>{if(dict.inventorySlots?.[i])el.textContent=dict.inventorySlots[i];});
    const profileStats = document.querySelectorAll(".stats-grid .stat-card span"); profileStats.forEach((el,i)=>{if(dict.profileStats?.[i])el.textContent=dict.profileStats[i];});
    set("#emptyNotebook h3", dict.emptyNotebook); set("#emptyNotebook p", dict.emptyNotebookDesc);
    renderPresets();
    renderThemeShop();
}


async function saveAppearance() {
    const result = await runAction("set_appearance", {
        theme: state.theme,
        font: state.font,
        language: state.language || "ru"
    });

    if (result) {
        applyAppearance();
    }
}


// -----------------------------
// Переключение вкладок
// -----------------------------

function showTab(tab) {
    currentTab = tab;

    document.querySelectorAll(".nav-link").forEach(button => {
        button.classList.toggle("active", button.dataset.tab === tab);
    });

    document.querySelectorAll(".tab-panel").forEach(panel => {
        panel.classList.toggle("active", panel.id === "tab-" + tab);
    });

    renderHeader();
    applyLanguage();

    if (tab === "notebook") {
        playNotebookOpening();
    }

    onTabShown(tab);

    if (tab === "premium" && typeof pmOnTabShown === "function") pmOnTabShown();
}


// Перелистывание страниц блокнота.
function flipNotebook(direction) {
    if (notebookFlipping) return;

    const tasks = (state.notebookTasks || []).filter(task =>
        notebookFilter === "all" || task.status === notebookFilter
    );

    const spreads = Math.max(
        1, Math.ceil(tasks.length / (TASKS_PER_PAGE * 2))
    );

    const target = notebookSpread + direction;

    if (target < 0 || target >= spreads) return;

    const book = document.getElementById("notebookBook");
    const leaf = document.createElement("div");

    leaf.className = "page-leaf " + (direction > 0 ? "leaf-next" : "leaf-prev");
    book.appendChild(leaf);

    notebookFlipping = true;

    // Содержимое меняется в середине переворота, когда лист стоит ребром.
    setTimeout(() => {
        notebookSpread = target;
        renderNotebook();
    }, 330);

    leaf.addEventListener("animationend", () => {
        leaf.remove();
        notebookFlipping = false;
    });
}


// Анимация открытия блокнота.
function playNotebookOpening() {
    const book = document.getElementById("notebookBook");

    if (!book) return;

    book.classList.remove("opening");
    void book.offsetWidth;          // перезапуск анимации
    book.classList.add("opening");
}


// -----------------------------
// Обработчики интерфейса
// -----------------------------

document.querySelectorAll(".nav-link").forEach(button => {
    button.addEventListener("click", () => showTab(button.dataset.tab));
});


document.querySelectorAll("[data-go]").forEach(button => {
    button.addEventListener("click", () => showTab(button.dataset.go));
});


document.getElementById("openTaskForm").addEventListener("click", () => {
    document.getElementById("taskForm").classList.remove("hidden");
});


document.getElementById("emptyCreate").addEventListener("click", () => {
    document.getElementById("taskForm").classList.remove("hidden");
});


["closeTaskForm", "cancelTask"].forEach(id => {
    document.getElementById(id).addEventListener("click", () => {
        document.getElementById("taskForm").classList.add("hidden");
    });
});


document.getElementById("taskDifficulty").addEventListener("change", event => {
    const hard = event.target.value === "hard";
    const select = document.getElementById("taskDuration");

    select.innerHTML = hard
        ? [30,35,40,45,50].map(value => `<option value="${value}">${value} ${tr("minutes")}</option>`).join("")
        : [10,15].map(value => `<option value="${value}">${value} ${tr("minutes")}</option>`).join("");

    const hints = {
        ru: hard ? "Сложное задание: от 30 до 50 минут." : "Лёгкое задание: от 10 до 15 минут.",
        en: hard ? "Hard task: 30 to 50 minutes." : "Easy task: 10 to 15 minutes.",
        uz: hard ? "Qiyin vazifa: 30–50 daqiqa." : "Oson vazifa: 10–15 daqiqa.",
        it: hard ? "Attività difficile: da 30 a 50 minuti." : "Attività facile: da 10 a 15 minuti.",
        pt: hard ? "Tarefa difícil: 30 a 50 minutos." : "Tarefa fácil: 10 a 15 minutos.",
        tg: hard ? "Вазифаи душвор: 30 то 50 дақиқа." : "Вазифаи осон: 10 то 15 дақиқа."
    };
    document.getElementById("durationHint").textContent = hints[state.language || "ru"];
});


document.getElementById("presetTasks").addEventListener("click", event => {
    const button = event.target.closest("[data-preset]");
    if (!button) return;

    const presetIndex = Number(button.dataset.preset);
    const preset = PRESET_TASKS[presetIndex];
    if (!preset) return;

    document.getElementById("taskForm").classList.remove("hidden");
    document.getElementById("taskName").value = presetText(preset, presetIndex)[0];

    const difficulty = document.getElementById("taskDifficulty");
    difficulty.value = preset.difficulty;
    difficulty.dispatchEvent(new Event("change"));

    document.getElementById("taskDuration").value = String(preset.duration);
    document.getElementById("taskForm").scrollIntoView({ behavior: "smooth", block: "center" });
    document.getElementById("taskName").focus();
});


document.getElementById("createTaskForm").addEventListener("submit", async event => {
    event.preventDefault();

    const name = document.getElementById("taskName").value.trim();

    if (!name) {
        toast("Введи название задания.", "error");
        return;
    }

    const result = await api("start_task", {
        name: name,
        difficulty: document.getElementById("taskDifficulty").value,
        duration: Number(document.getElementById("taskDuration").value)
    }).catch(error => {
        toast(error.message, "error");
        return null;
    });

    if (!result) return;

    renderAll();

    document.getElementById("createTaskForm").reset();

    document.getElementById("taskDifficulty").dispatchEvent(
        new Event("change")
    );

    document.getElementById("taskForm").classList.add("hidden");

    toast("Задание началось. Удачи!", "success");
});


document.getElementById("taskList").addEventListener("click", event => {
    const complete = event.target.closest("[data-complete]");
    const cancel = event.target.closest("[data-cancel]");
    const focus = event.target.closest("[data-focus]");

    if (focus) startFocusMode(focus.dataset.focus);
    if (complete) {
        completeTask(complete.dataset.complete);
    }

    if (cancel) {
        removeTask(cancel.dataset.cancel);
    }
});


// -----------------------------
// Обработчики блокнота
// -----------------------------

document.getElementById("openNotebookForm").addEventListener("click", () => {
    showNotebookForm();
});


document.getElementById("emptyNotebookCreate").addEventListener("click", () => {
    showNotebookForm();
});


["closeNotebookForm", "cancelNotebookForm"].forEach(id => {
    document.getElementById(id).addEventListener("click", hideNotebookForm);
});


document.getElementById("createNotebookForm").addEventListener(
    "submit",
    saveNotebookTask
);


document.getElementById("notebookPrev").addEventListener(
    "click", () => flipNotebook(-1)
);

document.getElementById("notebookNext").addEventListener(
    "click", () => flipNotebook(1)
);

document.getElementById("notebookBook").addEventListener(
    "animationend",
    event => {
        if (event.target.id === "notebookBook") {
            event.target.classList.remove("opening");
        }
    }
);


document.getElementById("notebookFilters").addEventListener("click", event => {
    const button = event.target.closest("[data-notebook-filter]");

    if (!button) return;

    notebookSpread = 0;
    notebookFilter = button.dataset.notebookFilter;
    renderNotebook();
});


document.getElementById("notebookTaskList").addEventListener("click", event => {
    const status = event.target.closest("[data-notebook-status]");
    const edit = event.target.closest("[data-notebook-edit]");
    const review = event.target.closest("[data-notebook-review]");
    const remove = event.target.closest("[data-notebook-delete]");

    if (status) {
        setNotebookStatus(status.dataset.id, status.dataset.notebookStatus);
    }

    if (edit) {
        const task = state.notebookTasks.find(
            item => String(item.id) === edit.dataset.notebookEdit
        );

        if (task) {
            showNotebookForm(task);
        }
    }

    if (review) {
        openNotebookReview(review.dataset.notebookReview);
    }

    if (remove) {
        deleteNotebookTask(remove.dataset.notebookDelete);
    }
});


["closeReview", "cancelReview"].forEach(id => {
    document.getElementById(id).addEventListener("click", closeNotebookReview);
});


document.getElementById("saveReview").addEventListener(
    "click",
    saveNotebookReview
);


// -----------------------------
// Магазин
// -----------------------------

document.getElementById("shopFilters").addEventListener("click", event => {
    const button = event.target.closest("[data-filter]");

    if (!button) return;

    document.querySelectorAll("#shopFilters .filter-btn").forEach(item => {
        item.classList.toggle("active", item === button);
    });

    shopFilter = button.dataset.filter;
    renderShop();
});


document.getElementById("themeShopGrid").addEventListener("click", event => {
    const button = event.target.closest("[data-theme-buy]");
    if (button) buyTheme(button.dataset.themeBuy);
});

document.getElementById("shopGrid").addEventListener("click", event => {
    const button = event.target.closest("[data-buy]");

    if (button) {
        buyItem(button.dataset.buy);
    }
});


// -----------------------------
// Инвентарь
// -----------------------------

document.getElementById("inventoryGrid").addEventListener("click", event => {
    const use = event.target.closest("[data-use]");
    const equip = event.target.closest("[data-equip]");
    const unequip = event.target.closest("[data-unequip]");
    const chest = event.target.closest("[data-open-chest]");

    if (use) useItem(use.dataset.use);
    if (equip) equipItem(equip.dataset.equip);
    if (unequip) unequipItem(unequip.dataset.unequip);
    if (chest) openChest(chest.dataset.openChest);
});


// -----------------------------
// Звания
// -----------------------------

document.getElementById("titlesGrid").addEventListener("click", event => {
    const button = event.target.closest("[data-title]");

    if (button) {
        setTitle(button.dataset.title);
    }
});


// -----------------------------
// Настройки
// -----------------------------

document.querySelectorAll('input[name="themeChoice"]').forEach(input => {
    input.addEventListener("change", async () => {
        state.theme = input.value;
        applyAppearance();
        await saveAppearance();
        toast(tr("themeUpdated"), "success");
    });
});


document.getElementById("fontChoice").addEventListener("change", async event => {
    state.font = event.target.value;
    applyAppearance();
    await saveAppearance();
    toast(tr("fontUpdated"), "success");
});

document.getElementById("ownedThemeChoice").addEventListener("change", async event => {
    state.theme = event.target.value;
    applyAppearance();
    await saveAppearance();
    renderThemeShop();
});

document.getElementById("languageChoice").addEventListener("change", async event => {
    state.language = event.target.value;
    applyLanguage();
    document.getElementById("taskDifficulty").dispatchEvent(new Event("change"));
    await saveAppearance();
    renderAll();
    toast(tr("languageUpdated"), "success");
});


document.getElementById("resetAppearance").addEventListener("click", async () => {
    state.theme = "sakura";
    state.font = "modern";
    state.language = "ru";

    applyAppearance();
    await saveAppearance();

    toast(tr("appearanceReset"));
});


document.getElementById("saveName").addEventListener("click", saveName);


// -----------------------------
// Окна наград
// -----------------------------

["closeReward", "rewardOk"].forEach(id => {
    document.getElementById(id).addEventListener("click", () => {
        document.getElementById("rewardModal").classList.add("hidden");
    });
});


document.getElementById("chestOk").addEventListener("click", () => {
    document.getElementById("chestModal").classList.add("hidden");
});


// -----------------------------
// Режим фокуса и фоновые звуки
// -----------------------------

function stopFocusSound() {
    if (FOCUS_SOUND.timer) clearInterval(FOCUS_SOUND.timer);
    FOCUS_SOUND.timer = null;
    if (FOCUS_SOUND.source) { try { FOCUS_SOUND.source.stop(); } catch (e) {} }
    if (FOCUS_SOUND.context) { try { FOCUS_SOUND.context.close(); } catch (e) {} }
    FOCUS_SOUND.context = null; FOCUS_SOUND.source = null; FOCUS_SOUND.gain = null;
    FOCUS_SOUND.active = false;
    const button = document.getElementById("focusSoundToggle");
    if (button) button.textContent = tr("soundOff");
}

async function playFocusSound(kind) {
    stopFocusSound();
    if (kind === "off") return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) { toast("Браузер не поддерживает фоновый звук.", "error"); return; }
    const ctx = new AudioCtx();
    FOCUS_SOUND.context = ctx;
    await ctx.resume();
    const master = ctx.createGain(); master.gain.value = 0.035; master.connect(ctx.destination);
    FOCUS_SOUND.gain = master;
    if (kind === "lofi") {
        const osc = ctx.createOscillator(); const filter = ctx.createBiquadFilter();
        osc.type = "triangle"; osc.frequency.value = 110; filter.type = "lowpass"; filter.frequency.value = 420;
        osc.connect(filter); filter.connect(master); osc.start(); FOCUS_SOUND.source = osc;
    } else if (kind === "clock") {
        const click = () => { const osc = ctx.createOscillator(); const g = ctx.createGain(); osc.frequency.value = 850; g.gain.setValueAtTime(0.05, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.045); osc.connect(g); g.connect(master); osc.start(); osc.stop(ctx.currentTime + 0.05); };
        click(); FOCUS_SOUND.timer = setInterval(click, 1000);
    } else {
        const length = ctx.sampleRate * 2; const buffer = ctx.createBuffer(1, length, ctx.sampleRate); const data = buffer.getChannelData(0);
        for (let i=0;i<length;i++) data[i] = (Math.random()*2-1) * (kind === "rain" ? 0.45 : 0.22);
        const noise = ctx.createBufferSource(); noise.buffer = buffer; noise.loop = true;
        const filter = ctx.createBiquadFilter(); filter.type = "lowpass"; filter.frequency.value = kind === "rain" ? 900 : 260;
        noise.connect(filter); filter.connect(master); noise.start(); FOCUS_SOUND.source = noise;
    }
    FOCUS_SOUND.active = true;
    document.getElementById("focusSoundToggle").textContent = tr("soundOn");
}

function startFocusMode(id) {
    const task = state.tasks.find(item => String(item.id) === String(id));
    if (!task) return;
    focusTaskId = task.id;
    document.getElementById("focusTaskName").textContent = task.name;
    document.getElementById("focusMode").classList.remove("hidden");
    document.body.classList.add("focus-active");
    document.getElementById("focusSound").value = "rain";
    document.getElementById("focusClock").textContent = formatTime(task.endAt - Date.now());
    document.getElementById("focusSoundToggle").textContent = tr("soundOff");
    playFocusSound("rain");
}

function exitFocusMode() {
    document.getElementById("focusMode").classList.add("hidden");
    document.body.classList.remove("focus-active");
    stopFocusSound(); focusTaskId = null;
}

document.getElementById("exitFocus").addEventListener("click", exitFocusMode);
document.getElementById("focusSound").addEventListener("change", event => playFocusSound(event.target.value));
document.getElementById("focusSoundToggle").addEventListener("click", () => {
    if (FOCUS_SOUND.active) stopFocusSound();
    else playFocusSound(document.getElementById("focusSound").value);
});

// -----------------------------
// Таймеры
// -----------------------------

function tick() {
    if (!state) return;

    const now = Date.now();

    const expired = state.tasks.filter(
        task => now >= task.endAt && !expiringTasks.has(task.id)
    );

    if (expired.length) {
        expired.forEach(async task => {
            expiringTasks.add(task.id);

            try {
                await api("cancel_task", {
                    id: task.id
                });

                toast(
                    "Время задания «" + task.name + "» вышло. Награда не начислена.",
                    "error"
                );

                renderAll();

            } catch (error) {
                console.error(error);
            } finally {
                expiringTasks.delete(task.id);
            }
        });
    }

    document.querySelectorAll("[data-timer]").forEach(node => {
        const task = state.tasks.find(
            item => String(item.id) === node.dataset.timer
        );

        if (task) {
            node.textContent = formatTime(task.endAt - now);

            node.classList.toggle(
                "urgent",
                task.endAt - now < 60000
            );
        }
    });

    if (focusTaskId !== null) {
        const focusTask = state.tasks.find(item => String(item.id) === String(focusTaskId));
        if (focusTask) document.getElementById("focusClock").textContent = formatTime(focusTask.endAt - now);
        else exitFocusMode();
    }

    activeEffects();

    if (currentTab === "tasks") {
        renderEffects();
    }
}


// -----------------------------
// Запуск сайта
// -----------------------------

// Сначала грузим данные с сервера, цитата — вторична и не должна ломать запуск.
loadState();

try {
    showRandomQuote();
} catch (error) {
    console.error(error);
}

setInterval(tick, 1000);

// Периодически обновляем данные с сервера.
// Это также позволяет обнаружить наступление нового дня.
setInterval(loadState, 60000);
