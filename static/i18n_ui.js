// LastSecond — единый слой перевода интерфейса.
// Берёт русский текст, который выводит сайт (статичный и созданный скриптами),
// и подменяет его на выбранный язык: en, uz, it, pt, tg.
// Порядок переводов в каждой строке:  [русский, en, uz, it, pt, tg]

const I18N_LANGS = ["en", "uz", "it", "pt", "tg"];

const I18N_ROWS = [
    // ---------- Меню и общие надписи ----------
    ["Новичок", "Novice", "Yangi boshlovchi", "Novizio", "Novato", "Навомӯз"],
    ["Путник", "Traveler", "Sayyoh", "Viaggiatore", "Viajante", "Роҳгузар"],
    ["✧ Совет дня", "✧ Tip of the day", "✧ Kun maslahati", "✧ Consiglio del giorno", "✧ Dica do dia", "✧ Маслиҳати рӯз"],
    ["Большие достижения начинаются с маленьких шагов.", "Big achievements begin with small steps.", "Katta yutuqlar kichik qadamlardan boshlanadi.", "I grandi traguardi iniziano con piccoli passi.", "Grandes conquistas começam com pequenos passos.", "Дастовардҳои бузург аз қадамҳои хурд оғоз мешаванд."],
    ["LastSecond v1.0 · Серверное сохранение", "LastSecond v1.0 · Server saving", "LastSecond v1.0 · Serverda saqlash", "LastSecond v1.0 · Salvataggio sul server", "LastSecond v1.0 · Salvamento no servidor", "LastSecond v1.0 · Захира дар сервер"],
    ["Твой прогресс сохраняется на сервере", "Your progress is saved on the server", "Yutug‘ing serverda saqlanadi", "I tuoi progressi vengono salvati sul server", "Seu progresso é salvo no servidor", "Пешрафти ту дар сервер захира мешавад"],
    ["ТВОЁ ПРИКЛЮЧЕНИЕ", "YOUR ADVENTURE", "SENING SARGUZASHTING", "LA TUA AVVENTURA", "SUA AVENTURA", "САРГУЗАШТИ ТУ"],
    ["монет", "coins", "tanga", "monete", "moedas", "танга"],
    ["опыта", "experience", "tajriba", "esperienza", "experiência", "таҷриба"],
    ["УР.", "LV.", "DAR.", "LIV.", "NÍV.", "САТҲ"],
    ["Отмена", "Cancel", "Bekor qilish", "Annulla", "Cancelar", "Бекор кардан"],
    ["Отлично!", "Great!", "Ajoyib!", "Ottimo!", "Ótimo!", "Олӣ!"],
    ["Пусто", "Empty", "Bo‘sh", "Vuoto", "Vazio", "Холӣ"],
    ["Все", "All", "Hammasi", "Tutti", "Todos", "Ҳама"],

    // ---------- Главная: задания ----------
    ["Ежедневные задания", "Daily tasks", "Kundalik vazifalar", "Attività giornaliere", "Tarefas diárias", "Вазифаҳои ҳаррӯза"],
    ["ТВОЙ ПУТЬ НАЧИНАЕТСЯ", "YOUR JOURNEY BEGINS", "SENING YO‘LING BOSHLANADI", "IL TUO VIAGGIO INIZIA", "SUA JORNADA COMEÇA", "РОҲИ ТУ ОҒОЗ МЕШАВАД"],
    ["Каждый день —", "Every day is", "Har kun —", "Ogni giorno è", "Todo dia é", "Ҳар рӯз —"],
    ["новое приключение.", "a new adventure.", "yangi sarguzasht.", "una nuova avventura.", "uma nova aventura.", "саргузашти нав."],
    ["Создать задание", "Create a task", "Vazifa yaratish", "Crea un’attività", "Criar tarefa", "Сохтани вазифа"],
    ["Твои задания", "Your tasks", "Sening vazifalaring", "Le tue attività", "Suas tarefas", "Вазифаҳои ту"],
    ["＋ Новое задание", "＋ New task", "＋ Yangi vazifa", "＋ Nuova attività", "＋ Nova tarefa", "＋ Вазифаи нав"],
    ["Дневной лимит монет", "Daily coin limit", "Kunlik tanga chegarasi", "Limite giornaliero di monete", "Limite diário de moedas", "Ҳадди тангаҳои рӯзона"],
    ["Не знаешь, что выполнить?", "Not sure what to do?", "Nima qilishni bilmaysanmi?", "Non sai cosa fare?", "Não sabe o que fazer?", "Намедонӣ чӣ кор кунӣ?"],
    ["Пока нет заданий", "No tasks yet", "Hozircha vazifalar yo‘q", "Nessuna attività", "Ainda não há tarefas", "Ҳоло вазифа нест"],
    ["Создай первое задание и начни собирать награды.", "Create your first task and start earning rewards.", "Birinchi vazifani yarating va mukofot to‘plashni boshlang.", "Crea la tua prima attività e inizia a ottenere ricompense.", "Crie sua primeira tarefa e comece a ganhar recompensas.", "Вазифаи аввалинро созед ва ҷамъ кардани мукофотро оғоз кунед."],
    ["ТВОИ УСИЛЕНИЯ", "YOUR BOOSTS", "SENING KUCHAYTIRGICHLARING", "I TUOI POTENZIAMENTI", "SEUS REFORÇOS", "ТАҚВИЯТҲОИ ТУ"],
    ["Активные эффекты", "Active effects", "Faol effektlar", "Effetti attivi", "Efeitos ativos", "Таъсирҳои фаъол"],
    ["Пока нет активных эффектов", "No active effects yet", "Hozircha faol effektlar yo‘q", "Nessun effetto attivo", "Nenhum efeito ativo", "Ҳоло таъсири фаъол нест"],
    ["Выбери испытание и время на его выполнение", "Choose a challenge and the time to complete it", "Sinovni va uni bajarish vaqtini tanla", "Scegli la sfida e il tempo per completarla", "Escolha o desafio e o tempo para concluí-lo", "Озмоиш ва вақти иҷрои онро интихоб кун"],
    ["Название задания", "Task name", "Vazifa nomi", "Nome dell’attività", "Nome da tarefa", "Номи вазифа"],
    ["Сложность", "Difficulty", "Qiyinlik", "Difficoltà", "Dificuldade", "Душворӣ"],
    ["Лёгкое", "Easy", "Oson", "Facile", "Fácil", "Осон"],
    ["Сложное", "Hard", "Qiyin", "Difficile", "Difícil", "Душвор"],
    ["Среднее", "Medium", "O‘rta", "Medio", "Média", "Миёна"],
    ["Время на выполнение", "Time to complete", "Bajarish vaqti", "Tempo di completamento", "Tempo de conclusão", "Вақти иҷро"],
    ["Начать задание", "Start task", "Vazifani boshlash", "Inizia l’attività", "Iniciar tarefa", "Оғози вазифа"],
    ["Новое задание", "New task", "Yangi vazifa", "Nuova attività", "Nova tarefa", "Вазифаи нав"],
    ["Выполнено", "Completed", "Bajarildi", "Completato", "Concluído", "Иҷро шуд"],
    ["ЗАДАНИЕ ЗАВЕРШЕНО", "TASK COMPLETED", "VAZIFA BAJARILDI", "ATTIVITÀ COMPLETATA", "TAREFA CONCLUÍDA", "ВАЗИФА ИҶРО ШУД"],
    ["Награда получена!", "Reward received!", "Mukofot olindi!", "Ricompensa ricevuta!", "Recompensa recebida!", "Мукофот гирифта шуд!"],
    ["СОДЕРЖИМОЕ СУНДУКА", "CHEST CONTENTS", "SANDIQ ICHIDAGILAR", "CONTENUTO DEL FORZIERE", "CONTEÚDO DO BAÚ", "МУҲТАВОИ САНДУҚ"],
    ["Сокровище найдено!", "Treasure found!", "Xazina topildi!", "Tesoro trovato!", "Tesouro encontrado!", "Ганҷ ёфт шуд!"],
    ["Забрать награду", "Claim reward", "Mukofotni olish", "Ritira la ricompensa", "Pegar recompensa", "Гирифтани мукофот"],
    ["Выйти из режима фокуса", "Exit focus mode", "Fokus rejimidan chiqish", "Esci dalla modalità focus", "Sair do modo foco", "Баромадан аз ҳолати тамаркуз"],
    ["ТВОЁ ВРЕМЯ ПРИНАДЛЕЖИТ ТЕБЕ", "YOUR TIME BELONGS TO YOU", "VAQTING O‘ZINGGA TEGISHLI", "IL TUO TEMPO È TUO", "SEU TEMPO PERTENCE A VOCÊ", "ВАҚТИ ТУ МАНСУБИ ТУСТ"],
    ["Задание", "Task", "Vazifa", "Attività", "Tarefa", "Вазифа"],
    ["Один шаг за раз. Не торопись — просто продолжай.", "One step at a time. Don’t rush — just keep going.", "Bir vaqtda bir qadam. Shoshilma — davom et.", "Un passo alla volta. Non avere fretta — continua.", "Um passo de cada vez. Não tenha pressa — apenas continue.", "Як қадам дар як вақт. Шитоб накун — идома деҳ."],
    ["Фоновый звук", "Background sound", "Fon tovushi", "Suono di sottofondo", "Som de fundo", "Садои замина"],
    ["Дождь", "Rain", "Yomg‘ir", "Pioggia", "Chuva", "Борон"],
    ["Камин", "Fireplace", "Kamin", "Camino", "Lareira", "Оташдон"],
    ["Лоу-фай", "Lo-fi", "Lo-fi", "Lo-fi", "Lo-fi", "Lo-fi"],
    ["Тиканье часов", "Clock ticking", "Soat tiqillashi", "Ticchettio dell’orologio", "Tique-taque do relógio", "Тиқ-тиқи соат"],
    ["Без звука", "No sound", "Ovozsiz", "Senza suono", "Sem som", "Бе садо"],
    ["Звук: выкл.", "Sound: off", "Ovoz: o‘chiq", "Suono: off", "Som: desligado", "Садо: хомӯш"],
    ["✦ LASTSECOND · СОСРЕДОТОЧЬСЯ НА СВОЁМ ПУТИ ✦", "✦ LASTSECOND · FOCUS ON YOUR PATH ✦", "✦ LASTSECOND · O‘Z YO‘LINGGA E’TIBOR QARAT ✦", "✦ LASTSECOND · CONCENTRATI SUL TUO CAMMINO ✦", "✦ LASTSECOND · FOQUE NO SEU CAMINHO ✦", "✦ LASTSECOND · БА РОҲИ ХУД ТАМАРКУЗ КУН ✦"],

    // ---------- Список заданий (блокнот) ----------
    ["ТВОИ ЛИЧНЫЕ ЦЕЛИ", "YOUR PERSONAL GOALS", "SHAXSIY MAQSADLARING", "I TUOI OBIETTIVI PERSONALI", "SUAS METAS PESSOAIS", "ҲАДАФҲОИ ШАХСИИ ТУ"],
    ["Список заданий", "Task list", "Vazifalar ro‘yxati", "Elenco attività", "Lista de tarefas", "Рӯйхати вазифаҳо"],
    ["Записывай свои цели, следи за выполнением и сохраняй результаты.", "Write down your goals, track progress and save your results.", "Maqsadlaringni yoz, bajarilishini kuzat va natijalarni saqla.", "Scrivi i tuoi obiettivi, segui i progressi e salva i risultati.", "Anote suas metas, acompanhe o progresso e salve os resultados.", "Ҳадафҳоятро навису пешрафтро пайгирӣ кун ва натиҷаҳоро захира намо."],
    ["ТВОЙ ПЛАН", "YOUR PLAN", "SENING REJANG", "IL TUO PIANO", "SEU PLANO", "НАҚШАИ ТУ"],
    ["Мой блокнот", "My notebook", "Mening daftarim", "Il mio taccuino", "Meu caderno", "Дафтарчаи ман"],
    ["＋ Добавить задание", "＋ Add task", "＋ Vazifa qo‘shish", "＋ Aggiungi attività", "＋ Adicionar tarefa", "＋ Илова кардани вазифа"],
    ["Заполни информацию о своей цели.", "Fill in the details of your goal.", "Maqsading haqida ma’lumotni to‘ldir.", "Compila le informazioni sul tuo obiettivo.", "Preencha as informações da sua meta.", "Маълумот дар бораи ҳадафатро пур кун."],
    ["Цель задания", "Task goal", "Vazifa maqsadi", "Obiettivo dell’attività", "Meta da tarefa", "Ҳадафи вазифа"],
    ["Описание", "Description", "Tavsif", "Descrizione", "Descrição", "Тавсиф"],
    ["Сохранить задание", "Save task", "Vazifani saqlash", "Salva attività", "Salvar tarefa", "Захира кардани вазифа"],
    ["Редактирование задания", "Edit task", "Vazifani tahrirlash", "Modifica attività", "Editar tarefa", "Таҳрири вазифа"],
    ["✕ Не сделано", "✕ Not done", "✕ Bajarilmadi", "✕ Non fatto", "✕ Não feito", "✕ Иҷро нашуд"],
    ["◷ В процессе", "◷ In progress", "◷ Jarayonda", "◷ In corso", "◷ Em andamento", "◷ Дар ҷараён"],
    ["✓ Сделано", "✓ Done", "✓ Bajarildi", "✓ Fatto", "✓ Feito", "✓ Иҷро шуд"],
    ["Цель:", "Goal:", "Maqsad:", "Obiettivo:", "Meta:", "Ҳадаф:"],
    ["Описание:", "Description:", "Tavsif:", "Descrizione:", "Descrição:", "Тавсиф:"],
    ["Пока нет записей о результатах.", "No result notes yet.", "Natijalar haqida yozuvlar hozircha yo‘q.", "Ancora nessuna nota sui risultati.", "Ainda não há anotações de resultados.", "Ҳоло сабти натиҷаҳо нест."],
    ["Изменить", "Edit", "Tahrirlash", "Modifica", "Editar", "Тағйир додан"],
    ["Удалить", "Delete", "O‘chirish", "Elimina", "Excluir", "Нест кардан"],
    ["‹ Назад", "‹ Back", "‹ Orqaga", "‹ Indietro", "‹ Voltar", "‹ Бозгашт"],
    ["Вперёд ›", "Next ›", "Oldinga ›", "Avanti ›", "Avançar ›", "Пеш ›"],
    ["Твой блокнот пока пуст", "Your notebook is empty", "Daftaring hozircha bo‘sh", "Il tuo taccuino è vuoto", "Seu caderno está vazio", "Дафтарчаи ту ҳоло холӣ аст"],
    ["Добавь первое задание и начни двигаться к своей цели.", "Add your first task and start moving toward your goal.", "Birinchi vazifani qo‘sh va maqsad sari harakatlan.", "Aggiungi la prima attività e muoviti verso il tuo obiettivo.", "Adicione a primeira tarefa e avance rumo à sua meta.", "Вазифаи аввалинро илова кун ва ба сӯи ҳадаф ҳаракат кун."],
    ["ТВОИ РЕЗУЛЬТАТЫ", "YOUR RESULTS", "SENING NATIJALARING", "I TUOI RISULTATI", "SEUS RESULTADOS", "НАТИҶАҲОИ ТУ"],
    ["Что ты успел сделать?", "What have you managed to do?", "Nimalarni ulgurding?", "Cosa sei riuscito a fare?", "O que você conseguiu fazer?", "Чӣ кор карда тавонистӣ?"],
    ["Сохранить Review", "Save Review", "Review’ni saqlash", "Salva Review", "Salvar Review", "Захира кардани Review"],
    ["В этой категории пока нет заданий.", "There are no tasks in this category yet.", "Bu toifada hozircha vazifalar yo‘q.", "Non ci sono ancora attività in questa categoria.", "Ainda não há tarefas nesta categoria.", "Дар ин категория ҳоло вазифа нест."],

    // ---------- Магазин ----------
    ["ТОРГОВАЯ ГИЛЬДИЯ", "TRADING GUILD", "SAVDO GILDIYASI", "GILDA DEI MERCANTI", "GUILDA DE COMÉRCIO", "ГИЛЬДИЯИ ТИҶОРАТ"],
    ["Магазин предметов", "Item shop", "Buyumlar do‘koni", "Negozio di oggetti", "Loja de itens", "Мағозаи ашёҳо"],
    ["Обменивай монеты на полезные предметы для своего приключения.", "Trade coins for useful items for your adventure.", "Tangalarni sarguzashting uchun foydali buyumlarga almashtir.", "Scambia le monete con oggetti utili per la tua avventura.", "Troque moedas por itens úteis para a sua aventura.", "Тангаҳоро ба ашёи муфид барои саргузашти худ иваз кун."],
    ["Все предметы", "All items", "Barcha buyumlar", "Tutti gli oggetti", "Todos os itens", "Ҳамаи ашёҳо"],
    ["Зелья", "Potions", "Iksirlar", "Pozioni", "Poções", "Шарбатҳо"],
    ["Артефакты", "Artifacts", "Artefaktlar", "Artefatti", "Artefatos", "Артефактҳо"],
    ["Сундуки", "Chests", "Sandiqlar", "Forzieri", "Baús", "Сандуқҳо"],
    ["Усилители", "Boosters", "Kuchaytirgichlar", "Potenziatori", "Potenciadores", "Тақвиятдиҳандаҳо"],
    ["КОЛЛЕКЦИЯ ОФОРМЛЕНИЯ", "THEME COLLECTION", "MAVZULAR TO‘PLAMI", "COLLEZIONE DI TEMI", "COLEÇÃO DE TEMAS", "МАҶМӮАИ МАВЗӮЪҲО"],
    ["Темы сайта", "Site themes", "Sayt mavzulari", "Temi del sito", "Temas do site", "Мавзӯъҳои сайт"],
    ["Покупай и меняй атмосферу", "Buy and change the atmosphere", "Sotib ol va muhitni o‘zgartir", "Acquista e cambia atmosfera", "Compre e mude a atmosfera", "Бихар ва фазоро иваз кун"],
    ["Океан", "Ocean", "Okean", "Oceano", "Oceano", "Уқёнус"],
    ["Изумруд", "Emerald", "Zumrad", "Smeraldo", "Esmeralda", "Зумуррад"],
    ["Неоновая ночь", "Neon Night", "Neon tun", "Notte al neon", "Noite neon", "Шаби неон"],
    ["Древний свиток", "Ancient Scroll", "Qadimiy o‘ram", "Antica pergamena", "Pergaminho antigo", "Тумори қадим"],
    ["Изумрудный лес", "Emerald Forest", "Zumrad o‘rmon", "Foresta di smeraldo", "Floresta esmeralda", "Ҷангали зумуррад"],
    ["Северное сияние", "Aurora", "Shimoliy nur", "Aurora boreale", "Aurora boreal", "Шафақи шимолӣ"],
    ["Полночь", "Midnight", "Yarim tun", "Mezzanotte", "Meia-noite", "Нимашаб"],
    ["Лавандовый сон", "Lavender Dream", "Lavanda tushi", "Sogno di lavanda", "Sonho de lavanda", "Хоби лаванда"],
    ["Сакура", "Sakura", "Sakura", "Sakura", "Sakura", "Сакура"],
    ["Закат", "Sunset", "Quyosh botishi", "Tramonto", "Pôr do sol", "Ғуруби офтоб"],
    ["Синие и бирюзовые оттенки спокойствия.", "Calm blue and turquoise shades.", "Tinchlikning ko‘k va firuza ranglari.", "Calme sfumature di blu e turchese.", "Tons calmos de azul e turquesa.", "Рангҳои ором: кабуд ва фирӯзаӣ."],
    ["Зелёные и мятные оттенки.", "Green and mint shades.", "Yashil va yalpiz ranglari.", "Sfumature di verde e menta.", "Tons de verde e menta.", "Рангҳои сабз ва наъноӣ."],
    ["Фиолетовые и электрические синие оттенки.", "Purple and electric blue shades.", "Binafsha va elektr ko‘k ranglari.", "Sfumature di viola e blu elettrico.", "Tons de roxo e azul elétrico.", "Рангҳои binafsha ва кабуди электрикӣ."],
    ["Тёплый пергамент, бронза и загадочная атмосфера.", "Warm parchment, bronze and a mysterious atmosphere.", "Iliq pergament, bronza va sirli muhit.", "Pergamena calda, bronzo e atmosfera misteriosa.", "Pergaminho quente, bronze e atmosfera misteriosa.", "Пергаменти гарм, биринҷӣ ва фазои пурасрор."],
    ["Глубокие зелёные оттенки и природное спокойствие.", "Deep green shades and natural calm.", "Chuqur yashil ranglar va tabiat sokinligi.", "Verdi profondi e calma della natura.", "Tons de verde profundo e calma da natureza.", "Рангҳои сабзи амиқ ва оромии табиат."],
    ["Холодные бирюзовые и небесные переливы.", "Cool turquoise and sky-blue shimmer.", "Sovuq firuza va osmon ranglari jilosi.", "Riflessi freddi di turchese e azzurro.", "Reflexos frios de turquesa e azul-celeste.", "Намудҳои хунуки фирӯзаӣ ва осмонӣ."],
    ["Графитовый интерфейс с серебряными акцентами.", "A graphite interface with silver accents.", "Kumush urg‘uli grafit interfeys.", "Interfaccia grafite con accenti argento.", "Interface grafite com detalhes prateados.", "Интерфейси графитӣ бо нуқтаҳои нуқрагин."],
    ["Мягкие сиреневые и лиловые оттенки.", "Soft lilac and violet shades.", "Yumshoq siren va binafsha ranglar.", "Morbide sfumature di lilla e viola.", "Tons suaves de lilás e violeta.", "Рангҳои мулоими бунафш ва арғувонӣ."],
    ["Розовый · золото", "Pink · gold", "Pushti · oltin", "Rosa · oro", "Rosa · dourado", "Гулобӣ · тилло"],
    ["Оранжевый · янтарь", "Orange · amber", "To‘q sariq · qahrabo", "Arancione · ambra", "Laranja · âmbar", "Норинҷӣ · қаҳрабо"],

    // ---------- Предметы ----------
    ["Зелье мудрости", "Potion of Wisdom", "Donolik iksiri", "Pozione della saggezza", "Poção da sabedoria", "Шарбати хирад"],
    ["Эликсир удачи", "Elixir of Luck", "Omad eliksiri", "Elisir della fortuna", "Elixir da sorte", "Эликсири бахт"],
    ["Амулет собирателя", "Collector’s Amulet", "Yig‘uvchi tumori", "Amuleto del collezionista", "Amuleto do coletor", "Тумори ҷамъоваранда"],
    ["Кольцо прозрения", "Ring of Insight", "Ziyraklik uzugi", "Anello della lungimiranza", "Anel da percepção", "Ангуштарини басират"],
    ["Кристалл концентрации", "Crystal of Focus", "Konsentratsiya kristali", "Cristallo della concentrazione", "Cristal da concentração", "Булӯри тамаркуз"],
    ["Деревянный сундук", "Wooden Chest", "Yog‘och sandiq", "Forziere di legno", "Baú de madeira", "Сандуқи чӯбин"],
    ["Королевский сундук", "Royal Chest", "Qirollik sandig‘i", "Forziere reale", "Baú real", "Сандуқи шоҳона"],
    ["Свиток удвоения", "Scroll of Doubling", "Ikkilantirish o‘rami", "Pergamena del raddoppio", "Pergaminho da duplicação", "Тумори дучанд"],
    ["Песочные часы", "Hourglass", "Qum soati", "Clessidra", "Ampulheta", "Соати регӣ"],
    ["+50% к EXP за задания на 30 минут.", "+50% EXP for tasks for 30 minutes.", "30 daqiqa davomida vazifalar uchun +50% EXP.", "+50% EXP per le attività per 30 minuti.", "+50% de EXP nas tarefas por 30 minutos.", "+50% EXP барои вазифаҳо дар 30 дақиқа."],
    ["+50% к монетам за задания на 30 минут.", "+50% coins for tasks for 30 minutes.", "30 daqiqa davomida vazifalar uchun +50% tanga.", "+50% monete per le attività per 30 minuti.", "+50% de moedas nas tarefas por 30 minutos.", "+50% танга барои вазифаҳо дар 30 дақиқа."],
    ["+15% к получаемым монетам. Пассивный бонус.", "+15% to coins earned. Passive bonus.", "Olinadigan tangalarga +15%. Passiv bonus.", "+15% alle monete ottenute. Bonus passivo.", "+15% nas moedas recebidas. Bônus passivo.", "+15% ба тангаҳои гирифташаванда. Бонуси ғайрифаъол."],
    ["+15% к получаемому опыту. Пассивный бонус.", "+15% to experience gained. Passive bonus.", "Olinadigan tajribaga +15%. Passiv bonus.", "+15% all’esperienza ottenuta. Bonus passivo.", "+15% na experiência recebida. Bônus passivo.", "+15% ба таҷрибаи гирифташаванда. Бонуси ғайрифаъол."],
    ["+10% к монетам и EXP. Пассивный бонус.", "+10% to coins and EXP. Passive bonus.", "Tangalar va EXP ga +10%. Passiv bonus.", "+10% a monete ed EXP. Bonus passivo.", "+10% em moedas e EXP. Bônus passivo.", "+10% ба танга ва EXP. Бонуси ғайрифаъол."],
    ["Случайная награда: монеты, опыт или предмет.", "Random reward: coins, experience or an item.", "Tasodifiy mukofot: tanga, tajriba yoki buyum.", "Ricompensa casuale: monete, esperienza o oggetto.", "Recompensa aleatória: moedas, experiência ou item.", "Мукофоти тасодуфӣ: танга, таҷриба ё ашё."],
    ["Больше шансов на ценные награды и артефакты.", "Better odds for valuable rewards and artifacts.", "Qimmatli mukofotlar va artefaktlar uchun imkoniyat ko‘proq.", "Più probabilità di ricompense di valore e artefatti.", "Mais chances de recompensas valiosas e artefatos.", "Имкони бештар барои мукофотҳо ва артефактҳои гаронбаҳо."],
    ["Удваивает итоговую награду за следующее задание.", "Doubles the final reward for the next task.", "Keyingi vazifa uchun yakuniy mukofotni ikki baravar oshiradi.", "Raddoppia la ricompensa finale della prossima attività.", "Dobra a recompensa final da próxima tarefa.", "Мукофоти ниҳоии вазифаи навбатиро дучанд мекунад."],
    ["Добавляют 10 минут к таймеру активного задания.", "Adds 10 minutes to the active task timer.", "Faol vazifa taymeriga 10 daqiqa qo‘shadi.", "Aggiunge 10 minuti al timer dell’attività attiva.", "Adiciona 10 minutos ao cronômetro da tarefa ativa.", "10 дақиқа ба таймери вазифаи фаъол илова мекунад."],

    // ---------- Инвентарь ----------
    ["ТВОИ ПРИПАСЫ", "YOUR SUPPLIES", "SENING ZAXIRALARING", "LE TUE SCORTE", "SEUS SUPRIMENTOS", "ЗАХИРАҲОИ ТУ"],
    ["Инвентарь", "Inventory", "Inventar", "Inventario", "Inventário", "Инвентар"],
    ["Используй расходуемые предметы и экипируй найденные артефакты.", "Use consumable items and equip the artifacts you find.", "Sarflanadigan buyumlarni ishlat va topilgan artefaktlarni kiy.", "Usa gli oggetti consumabili ed equipaggia gli artefatti trovati.", "Use itens consumíveis e equipe os artefatos encontrados.", "Ашёҳои истеъмолиро истифода бар ва артефактҳои ёфтаро пӯш."],
    ["СЛОТ АРТЕФАКТА I", "ARTIFACT SLOT I", "ARTEFAKT SLOTI I", "SLOT ARTEFATTO I", "SLOT DE ARTEFATO I", "ҶОИ АРТЕФАКТ I"],
    ["СЛОТ АРТЕФАКТА II", "ARTIFACT SLOT II", "ARTEFAKT SLOTI II", "SLOT ARTEFATTO II", "SLOT DE ARTEFATO II", "ҶОИ АРТЕФАКТ II"],
    ["СЛОТ АРТЕФАКТА III", "ARTIFACT SLOT III", "ARTEFAKT SLOTI III", "SLOT ARTEFATTO III", "SLOT DE ARTEFATO III", "ҶОИ АРТЕФАКТ III"],
    ["Инвентарь пуст", "Your inventory is empty", "Inventar bo‘sh", "L’inventario è vuoto", "Seu inventário está vazio", "Инвентар холӣ аст"],
    ["Загляни в магазин, чтобы подготовиться к новым испытаниям.", "Visit the shop to prepare for new challenges.", "Yangi sinovlarga tayyorlanish uchun do‘konga kir.", "Visita il negozio per prepararti a nuove sfide.", "Visite a loja para se preparar para novos desafios.", "Барои омодагӣ ба озмоишҳои нав ба мағоза бирав."],
    ["Открыть магазин", "Open the shop", "Do‘konni ochish", "Apri il negozio", "Abrir a loja", "Кушодани мағоза"],

    // ---------- Профиль ----------
    ["ПЕРСОНАЖ", "CHARACTER", "PERSONAJ", "PERSONAGGIO", "PERSONAGEM", "ШАХСИЯТ"],
    ["Профиль героя", "Hero profile", "Qahramon profili", "Profilo dell’eroe", "Perfil do herói", "Профили қаҳрамон"],
    ["Твоя статистика и достижения в одном месте.", "Your stats and achievements in one place.", "Statistika va yutuqlaring bir joyda.", "Le tue statistiche e i tuoi traguardi in un unico posto.", "Suas estatísticas e conquistas em um só lugar.", "Омор ва дастовардҳои ту дар як ҷо."],
    ["Сохранить имя", "Save name", "Ismni saqlash", "Salva nome", "Salvar nome", "Захира кардани ном"],
    ["УРОВЕНЬ", "LEVEL", "DARAJA", "LIVELLO", "NÍVEL", "САТҲ"],
    ["◈ Монеты", "◈ Coins", "◈ Tangalar", "◈ Monete", "◈ Moedas", "◈ Тангаҳо"],
    ["✧ Всего EXP", "✧ Total EXP", "✧ Jami EXP", "✧ EXP totale", "✧ EXP total", "✧ Ҳамаги EXP"],
    ["✓ Выполнено", "✓ Completed", "✓ Bajarilgan", "✓ Completate", "✓ Concluídas", "✓ Иҷрошуда"],
    ["♛ Открыто титулов", "♛ Titles unlocked", "♛ Ochilgan unvonlar", "♛ Titoli sbloccati", "♛ Títulos desbloqueados", "♛ Унвонҳои кушодашуда"],
    ["ПРОГРЕСС", "PROGRESS", "JARAYON", "PROGRESSO", "PROGRESSO", "ПЕШРАФТ"],
    ["Следующий уровень", "Next level", "Keyingi daraja", "Livello successivo", "Próximo nível", "Сатҳи оянда"],
    ["МАКСИМАЛЬНЫЙ УРОВЕНЬ · 88", "MAX LEVEL · 88", "MAKSIMAL DARAJA · 88", "LIVELLO MASSIMO · 88", "NÍVEL MÁXIMO · 88", "САТҲИ МАКСИМАЛӢ · 88"],

    // ---------- Титулы ----------
    ["ПУТЬ ГЕРОЯ", "HERO’S PATH", "QAHRAMON YO‘LI", "IL CAMMINO DELL’EROE", "CAMINHO DO HERÓI", "РОҲИ ҚАҲРАМОН"],
    ["Коллекция титулов", "Title collection", "Unvonlar to‘plami", "Collezione di titoli", "Coleção de títulos", "Маҷмӯаи унвонҳо"],
    ["Новые титулы открываются с каждым уровнем. Выбери тот, который отражает твой путь.", "New titles unlock with each level. Choose the one that reflects your path.", "Yangi unvonlar har bir darajada ochiladi. Yo‘lingni aks ettirganini tanla.", "Nuovi titoli si sbloccano a ogni livello. Scegli quello che riflette il tuo cammino.", "Novos títulos são desbloqueados a cada nível. Escolha o que reflete o seu caminho.", "Унвонҳои нав бо ҳар сатҳ кушода мешаванд. Яке аз онҳоро, ки роҳи туро нишон медиҳад, интихоб кун."],
    ["Исследователь", "Explorer", "Tadqiqotchi", "Esploratore", "Explorador", "Тадқиқотчӣ"],
    ["Мастер дисциплины", "Master of Discipline", "Intizom ustasi", "Maestro della disciplina", "Mestre da disciplina", "Устоди интизом"],
    ["Покоритель целей", "Goal Conqueror", "Maqsadlar zabt etuvchisi", "Conquistatore di obiettivi", "Conquistador de metas", "Фатҳкунандаи ҳадафҳо"],
    ["Опытный герой", "Seasoned Hero", "Tajribali qahramon", "Eroe esperto", "Herói experiente", "Қаҳрамони ботаҷриба"],
    ["Ветеран", "Veteran", "Faxriy", "Veterano", "Veterano", "Собиқадор"],
    ["Герой легенд", "Hero of Legends", "Afsonalar qahramoni", "Eroe delle leggende", "Herói das lendas", "Қаҳрамони афсонаҳо"],
    ["Архимастер", "Archmaster", "Arximaster", "Arcimaestro", "Arquimestre", "Архиустод"],
    ["Легенда гильдии", "Guild Legend", "Gildiya afsonasi", "Leggenda della gilda", "Lenda da guilda", "Афсонаи гильдия"],
    ["Владыка свершений", "Lord of Achievements", "Yutuqlar hukmdori", "Signore delle imprese", "Senhor das conquistas", "Ҳокими дастовардҳо"],
    ["Мифический герой", "Mythic Hero", "Mifik qahramon", "Eroe mitico", "Herói mítico", "Қаҳрамони устуравӣ"],
    ["Повелитель испытаний", "Lord of Trials", "Sinovlar hukmdori", "Signore delle prove", "Senhor das provações", "Ҳокими озмоишҳо"],
    ["Мастер приключений", "Adventure Master", "Sarguzashtlar ustasi", "Maestro delle avventure", "Mestre das aventuras", "Устоди саргузаштҳо"],
    ["Легендарный стратег", "Legendary Strategist", "Afsonaviy strateg", "Stratega leggendario", "Estrategista lendário", "Стратеги афсонавӣ"],
    ["Властелин времени", "Master of Time", "Vaqt hukmdori", "Signore del tempo", "Senhor do tempo", "Ҳокими вақт"],
    ["Верховный чемпион", "Supreme Champion", "Oliy chempion", "Campione supremo", "Campeão supremo", "Чемпиони олӣ"],
    ["Бессмертная легенда", "Immortal Legend", "O‘lmas afsona", "Leggenda immortale", "Lenda imortal", "Афсонаи ҷовидонӣ"],
    ["Бог свершений", "God of Achievements", "Yutuqlar xudosi", "Dio delle imprese", "Deus das conquistas", "Худои дастовардҳо"],

    // ---------- Настройки ----------
    ["ВНЕШНИЙ ВИД", "APPEARANCE", "KO‘RINISH", "ASPETTO", "APARÊNCIA", "НАМУДИ ЗОҲИРӢ"],
    ["Настройка интерфейса", "Interface settings", "Interfeys sozlamalari", "Impostazioni dell’interfaccia", "Configurações da interface", "Танзимоти интерфейс"],
    ["Выбери оформление и шрифт. Настройки сохраняются автоматически.", "Choose a theme and font. Settings are saved automatically.", "Mavzu va shriftni tanla. Sozlamalar avtomatik saqlanadi.", "Scegli tema e carattere. Le impostazioni vengono salvate automaticamente.", "Escolha o tema e a fonte. As configurações são salvas automaticamente.", "Мавзӯъ ва ҳарфҳоро интихоб кун. Танзимот худкор захира мешавад."],
    ["Цветовая тема", "Color theme", "Rang mavzusi", "Tema colore", "Tema de cores", "Мавзӯи рангӣ"],
    ["Меняет фон, панели, карточки, кнопки и акценты всего сайта.", "Changes the background, panels, cards, buttons and accents across the site.", "Butun saytning fon, panel, kartochka, tugma va urg‘ularini o‘zgartiradi.", "Cambia sfondo, pannelli, schede, pulsanti e accenti dell’intero sito.", "Altera o fundo, painéis, cartões, botões e destaques de todo o site.", "Фон, панелҳо, корточкаҳо, тугмаҳо ва таъкидҳои тамоми сайтро иваз мекунад."],
    ["Язык интерфейса", "Interface language", "Interfeys tili", "Lingua dell’interfaccia", "Idioma da interface", "Забони интерфейс"],
    ["Все основные надписи интерфейса будут переключаться на выбранный язык.", "All main interface labels will switch to the selected language.", "Interfeysning barcha asosiy yozuvlari tanlangan tilga o‘tadi.", "Tutte le principali etichette dell’interfaccia passeranno alla lingua scelta.", "Todos os principais textos da interface mudarão para o idioma escolhido.", "Ҳамаи навиштаҳои асосии интерфейс ба забони интихобшуда мегузаранд."],
    ["Язык сайта", "Site language", "Sayt tili", "Lingua del sito", "Idioma do site", "Забони сайт"],
    ["Русский", "Русский", "Русский", "Русский", "Русский", "Русский"],
    ["Мои темы", "My themes", "Mening mavzularim", "I miei temi", "Meus temas", "Мавзӯъҳои ман"],
    ["Выбирай только те темы, которые уже открыты в магазине.", "Choose only the themes you have already unlocked in the shop.", "Faqat do‘konda ochilgan mavzularni tanla.", "Scegli solo i temi già sbloccati nel negozio.", "Escolha apenas os temas já desbloqueados na loja.", "Фақат мавзӯъҳоеро интихоб кун, ки дар мағоза кушода шудаанд."],
    ["Активная тема", "Active theme", "Faol mavzu", "Tema attivo", "Tema ativo", "Мавзӯи фаъол"],
    ["Шрифт сайта", "Site font", "Sayt shrifti", "Carattere del sito", "Fonte do site", "Ҳарфи сайт"],
    ["Выбери один из доступных системных шрифтов.", "Choose one of the available system fonts.", "Mavjud tizim shriftlaridan birini tanla.", "Scegli uno dei caratteri di sistema disponibili.", "Escolha uma das fontes de sistema disponíveis.", "Яке аз ҳарфҳои мавҷудаи системавиро интихоб кун."],
    ["Стиль текста", "Text style", "Matn uslubi", "Stile del testo", "Estilo do texto", "Услуби матн"],
    ["System — системный", "System — default", "System — tizimli", "System — di sistema", "System — do sistema", "System — системавӣ"],
    ["Palatino — книжный", "Palatino — bookish", "Palatino — kitobiy", "Palatino — da libro", "Palatino — livresca", "Palatino — китобӣ"],
    ["Garamond — классический", "Garamond — classic", "Garamond — klassik", "Garamond — classico", "Garamond — clássica", "Garamond — классикӣ"],
    ["Impact — выразительный", "Impact — expressive", "Impact — ifodali", "Impact — espressivo", "Impact — expressiva", "Impact — таъсирбахш"],
    ["Consolas — технический", "Consolas — technical", "Consolas — texnik", "Consolas — tecnico", "Consolas — técnica", "Consolas — техникӣ"],
    ["Твой путь начинается здесь — LastSecond 123", "Your path begins here — LastSecond 123", "Yo‘ling shu yerdan boshlanadi — LastSecond 123", "Il tuo cammino inizia qui — LastSecond 123", "Seu caminho começa aqui — LastSecond 123", "Роҳи ту аз ин ҷо оғоз мешавад — LastSecond 123"],
    ["Сбросить оформление", "Reset appearance", "Ko‘rinishni tiklash", "Ripristina aspetto", "Redefinir aparência", "Барқарор кардани намуд"],

    // ---------- Цитаты ----------
    ["Уважай своё время — выполняй сегодня то, что запланировал.", "Respect your time — do today what you planned.", "Vaqtingni hurmat qil — bugun rejalashtirganingni bajar.", "Rispetta il tuo tempo: fai oggi ciò che hai pianificato.", "Respeite seu tempo — faça hoje o que planejou.", "Вақтатро ҳурмат кун — имрӯз он чиро, ки ба нақша гирифтаӣ, иҷро кун."],
    ["Дисциплина начинается там, где заканчиваются отговорки.", "Discipline begins where excuses end.", "Intizom bahonalar tugagan joydan boshlanadi.", "La disciplina inizia dove finiscono le scuse.", "A disciplina começa onde as desculpas terminam.", "Интизом аз он ҷо оғоз мешавад, ки баҳонаҳо тамом мешаванд."],
    ["Сосредоточенность — ключ к выполнению любой задачи.", "Focus is the key to completing any task.", "Diqqatni jamlash — har qanday vazifani bajarish kaliti.", "La concentrazione è la chiave per portare a termine qualsiasi compito.", "O foco é a chave para concluir qualquer tarefa.", "Тамаркуз — калиди иҷрои ҳар вазифа аст."],
    ["Не жди подходящего момента, создавай его своими действиями.", "Don’t wait for the right moment — create it with your actions.", "Qulay lahzani kutma, uni o‘z harakating bilan yarat.", "Non aspettare il momento giusto: crealo con le tue azioni.", "Não espere o momento certo — crie-o com suas ações.", "Лаҳзаи мувофиқро интизор нашав, онро бо амалҳои худ бисоз."],
    ["Каждое выполненное задание приближает тебя к цели.", "Every completed task brings you closer to your goal.", "Har bir bajarilgan vazifa seni maqsadga yaqinlashtiradi.", "Ogni attività completata ti avvicina al tuo obiettivo.", "Cada tarefa concluída aproxima você da meta.", "Ҳар вазифаи иҷрошуда туро ба ҳадаф наздик мекунад."],
    ["Успех — это результат ежедневных стараний.", "Success is the result of daily effort.", "Muvaffaqiyat — har kungi harakat natijasi.", "Il successo è il risultato dell’impegno quotidiano.", "Sucesso é resultado do esforço diário.", "Муваффақият — натиҷаи кӯшиши ҳаррӯза аст."],
    ["Время ограничено, поэтому используй его с умом.", "Time is limited, so use it wisely.", "Vaqt cheklangan, shuning uchun undan oqilona foydalan.", "Il tempo è limitato, quindi usalo con saggezza.", "O tempo é limitado, então use-o com sabedoria.", "Вақт маҳдуд аст, аз ин рӯ онро оқилона истифода бар."],
    ["Лучше сделать немного сегодня, чем сожалеть о бездействии завтра.", "Better to do a little today than regret doing nothing tomorrow.", "Ertaga hech narsa qilmaganingga afsuslanishdan, bugun ozgina qilgan yaxshi.", "Meglio fare un poco oggi che rimpiangere domani di non aver fatto nulla.", "Melhor fazer um pouco hoje do que se arrepender amanhã de não ter feito nada.", "Беҳтар аст имрӯз каме кор кунӣ, то фардо аз бекорӣ пушаймон шавӣ."],
    ["Трудолюбие превращает намерения в реальные результаты.", "Hard work turns intentions into real results.", "Mehnatsevarlik niyatlarni haqiqiy natijalarga aylantiradi.", "L’impegno trasforma le intenzioni in risultati concreti.", "O trabalho árduo transforma intenções em resultados reais.", "Меҳнатдӯстӣ ниятҳоро ба натиҷаҳои воқеӣ табдил медиҳад."],
    ["Не позволяй отвлечениям управлять твоим временем.", "Don’t let distractions control your time.", "Chalg‘ishlar vaqtingni boshqarishiga yo‘l qo‘yma.", "Non lasciare che le distrazioni gestiscano il tuo tempo.", "Não deixe as distrações controlarem o seu tempo.", "Нагузор, ки парешонкунандаҳо вақти туро идора кунанд."],
    ["Ответственность — это выполнять обещанное самому себе.", "Responsibility means keeping the promises you made to yourself.", "Mas’uliyat — o‘zingga bergan va’dani bajarishdir.", "Responsabilità significa mantenere le promesse fatte a se stessi.", "Responsabilidade é cumprir o que você prometeu a si mesmo.", "Масъулият — иҷрои ваъдаест, ки ба худ додаӣ."],
    ["Большие достижения начинаются с маленьких задач.", "Big achievements begin with small tasks.", "Katta yutuqlar kichik vazifalardan boshlanadi.", "I grandi traguardi iniziano da piccole attività.", "Grandes conquistas começam com pequenas tarefas.", "Дастовардҳои бузург аз вазифаҳои хурд оғоз мешаванд."],
    ["Не количество часов определяет результат, а концентрация.", "It’s not the number of hours that decides the result, but concentration.", "Natijani soatlar soni emas, konsentratsiya belgilaydi.", "Non è il numero di ore a determinare il risultato, ma la concentrazione.", "Não é o número de horas que define o resultado, mas a concentração.", "Натиҷаро шумораи соатҳо не, балки тамаркуз муайян мекунад."],
    ["Старайся не ради идеального результата, а ради прогресса.", "Strive for progress, not for a perfect result.", "Mukammal natija uchun emas, taraqqiyot uchun harakat qil.", "Impegnati per il progresso, non per un risultato perfetto.", "Esforce-se pelo progresso, não por um resultado perfeito.", "На барои натиҷаи комил, балки барои пешрафт кӯшиш кун."],
    ["Дедлайн учит ценить время, а дисциплина помогает его соблюдать.", "A deadline teaches you to value time, and discipline helps you keep it.", "Muddat vaqtning qadriga yetishni o‘rgatadi, intizom esa unga rioya qilishga yordam beradi.", "La scadenza insegna ad apprezzare il tempo e la disciplina aiuta a rispettarla.", "O prazo ensina a valorizar o tempo e a disciplina ajuda a cumpri-lo.", "Мӯҳлат қадри вақтро омӯзонад, интизом бошад риояи онро осон мекунад."],
    ["Я не откладываю задание на потом, я даю ему время созреть.", "I’m not postponing the task, I’m giving it time to ripen.", "Men vazifani keyinga qoldirmayman, unga pishib yetilish uchun vaqt beraman.", "Non rimando l’attività, le do il tempo di maturare.", "Não estou adiando a tarefa, estou dando tempo para ela amadurecer.", "Ман вазифаро ба баъд намегузорам, ба он вақти пухта расидан медиҳам."],
    ["Мой главный талант — начинать волноваться за день до дедлайна.", "My greatest talent is starting to worry a day before the deadline.", "Mening eng katta iste’dodim — muddatdan bir kun oldin xavotirlanishni boshlash.", "Il mio più grande talento è iniziare a preoccuparmi il giorno prima della scadenza.", "Meu maior talento é começar a me preocupar um dia antes do prazo.", "Истеъдоди асосии ман — як рӯз пеш аз мӯҳлат ба ташвиш афтодан."],
    ["Планировал закончить заранее, но заранее оказалось слишком рано.", "I planned to finish early, but early turned out to be too early.", "Oldindan tugatmoqchi edim, ammo «oldindan» juda erta bo‘lib chiqdi.", "Avevo pianificato di finire in anticipo, ma in anticipo era troppo presto.", "Planejei terminar com antecedência, mas antecedência acabou sendo cedo demais.", "Нақша дошт пеш аз мӯҳлат тамом кунам, аммо «пеш» хеле зуд баромад."],
    ["Концентрация на максимуме: уже 20 минут смотрю на задание.", "Maximum focus: I’ve been staring at the task for 20 minutes.", "Maksimal diqqat: 20 daqiqadan beri vazifaga qarab turibman.", "Concentrazione al massimo: fisso l’attività da 20 minuti.", "Foco máximo: já faz 20 minutos que olho para a tarefa.", "Тамаркузи ҳадди аксар: аллакай 20 дақиқа аст ба вазифа менигарам."],
    ["Дедлайн — единственная причина, по которой я становлюсь продуктивным.", "A deadline is the only reason I become productive.", "Muddat — men samarali bo‘lishimning yagona sababi.", "La scadenza è l’unico motivo per cui divento produttivo.", "O prazo é o único motivo pelo qual me torno produtivo.", "Мӯҳлат — ягона сабабест, ки ман самаранок мешавам."],

    // ---------- Уведомления и ответы сервера ----------
    ["Задание началось. Удачи!", "Task started. Good luck!", "Vazifa boshlandi. Omad!", "Attività iniziata. Buona fortuna!", "Tarefa iniciada. Boa sorte!", "Вазифа оғоз шуд. Бомуваффақият бош!"],
    ["Задание отменено.", "Task canceled.", "Vazifa bekor qilindi.", "Attività annullata.", "Tarefa cancelada.", "Вазифа бекор карда шуд."],
    ["Задание обновлено.", "Task updated.", "Vazifa yangilandi.", "Attività aggiornata.", "Tarefa atualizada.", "Вазифа навсозӣ шуд."],
    ["Новое задание добавлено.", "New task added.", "Yangi vazifa qo‘shildi.", "Nuova attività aggiunta.", "Nova tarefa adicionada.", "Вазифаи нав илова шуд."],
    ["Задание удалено.", "Task deleted.", "Vazifa o‘chirildi.", "Attività eliminata.", "Tarefa excluída.", "Вазифа нест карда шуд."],
    ["Задание отмечено как выполненное.", "Task marked as done.", "Vazifa bajarilgan deb belgilandi.", "Attività segnata come completata.", "Tarefa marcada como concluída.", "Вазифа ҳамчун иҷрошуда қайд шуд."],
    ["Задание отмечено как выполняемое.", "Task marked as in progress.", "Vazifa jarayonda deb belgilandi.", "Attività segnata come in corso.", "Tarefa marcada como em andamento.", "Вазифа ҳамчун дар ҷараён қайд шуд."],
    ["Задание отмечено как невыполненное.", "Task marked as not done.", "Vazifa bajarilmagan deb belgilandi.", "Attività segnata come non completata.", "Tarefa marcada como não concluída.", "Вазифа ҳамчун иҷронашуда қайд шуд."],
    ["Review сохранён.", "Review saved.", "Review saqlandi.", "Review salvata.", "Review salva.", "Review захира шуд."],
    ["Введи название задания.", "Enter a task name.", "Vazifa nomini kiriting.", "Inserisci il nome dell’attività.", "Digite o nome da tarefa.", "Номи вазифаро ворид кун."],
    ["Заполни название и цель задания.", "Fill in the task name and goal.", "Vazifa nomi va maqsadini to‘ldir.", "Compila il nome e l’obiettivo dell’attività.", "Preencha o nome e a meta da tarefa.", "Номи вазифа ва ҳадафро пур кун."],
    ["Ты действительно хочешь удалить это задание?", "Do you really want to delete this task?", "Haqiqatan ham bu vazifani o‘chirmoqchimisan?", "Vuoi davvero eliminare questa attività?", "Você realmente quer excluir esta tarefa?", "Оё ту ҳатман мехоҳӣ ин вазифаро нест кунӣ?"],
    ["Тема оформления применена.", "Theme applied.", "Mavzu qo‘llandi.", "Tema applicato.", "Tema aplicado.", "Мавзӯъ татбиқ шуд."],
    ["Свиток удвоения сработает при следующем задании.", "The Scroll of Doubling will work on your next task.", "Ikkilantirish o‘rami keyingi vazifada ishlaydi.", "La Pergamena del raddoppio funzionerà alla prossima attività.", "O Pergaminho da duplicação funcionará na próxima tarefa.", "Тумори дучанд дар вазифаи навбатӣ амал мекунад."],
    ["К таймеру задания добавлено 10 минут.", "10 minutes added to the task timer.", "Vazifa taymeriga 10 daqiqa qo‘shildi.", "Aggiunti 10 minuti al timer dell’attività.", "10 minutos adicionados ao cronômetro da tarefa.", "10 дақиқа ба таймери вазифа илова шуд."],
    ["Сначала начни задание, чтобы применить песочные часы.", "Start a task first to use the hourglass.", "Qum soatidan foydalanish uchun avval vazifani boshla.", "Inizia prima un’attività per usare la clessidra.", "Inicie uma tarefa primeiro para usar a ampulheta.", "Барои истифодаи соати регӣ аввал вазифа оғоз кун."],
    ["Артефакт экипирован.", "Artifact equipped.", "Artefakt kiyildi.", "Artefatto equipaggiato.", "Artefato equipado.", "Артефакт пӯшида шуд."],
    ["Артефакт снят.", "Artifact removed.", "Artefakt yechildi.", "Artefatto rimosso.", "Artefato removido.", "Артефакт гирифта шуд."],
    ["Титул снят.", "Title removed.", "Unvon yechildi.", "Titolo rimosso.", "Título removido.", "Унвон гирифта шуд."],
    ["Имя не должно быть пустым.", "The name must not be empty.", "Ism bo‘sh bo‘lmasligi kerak.", "Il nome non può essere vuoto.", "O nome não pode ficar vazio.", "Ном набояд холӣ бошад."],
    ["Имя героя обновлено.", "Hero name updated.", "Qahramon ismi yangilandi.", "Nome dell’eroe aggiornato.", "Nome do herói atualizado.", "Номи қаҳрамон навсозӣ шуд."],
    ["Браузер не поддерживает фоновый звук.", "Your browser doesn’t support background sound.", "Brauzer fon tovushini qo‘llab-quvvatlamaydi.", "Il browser non supporta l’audio di sottofondo.", "Seu navegador não suporta som de fundo.", "Браузер садои заминаро дастгирӣ намекунад."],
    ["Не удалось выполнить действие.", "Couldn’t complete the action.", "Amalni bajarib bo‘lmadi.", "Impossibile eseguire l’azione.", "Não foi possível concluir a ação.", "Амалро иҷро карда натавонист."],
    ["Не удалось загрузить сохранение.", "Couldn’t load the save.", "Saqlanmani yuklab bo‘lmadi.", "Impossibile caricare il salvataggio.", "Não foi possível carregar o salvamento.", "Захираро бор кардан натавонист."],
    ["Не удалось подключиться к серверу. Проверь main.py.", "Couldn’t connect to the server. Check main.py.", "Serverga ulanib bo‘lmadi. main.py ni tekshir.", "Impossibile connettersi al server. Controlla main.py.", "Não foi possível conectar ao servidor. Verifique o main.py.", "Ба сервер пайваст шудан натавонист. main.py-ро санҷ."],
    ["Ошибка соединения с сервером.", "Server connection error.", "Server bilan ulanish xatosi.", "Errore di connessione al server.", "Erro de conexão com o servidor.", "Хатои пайвастшавӣ бо сервер."],
    ["Дневной лимит монет уже достигнут.", "The daily coin limit has already been reached.", "Kunlik tanga chegarasiga allaqachon yetilgan.", "Il limite giornaliero di monete è già stato raggiunto.", "O limite diário de moedas já foi atingido.", "Ҳадди тангаҳои рӯзона аллакай расидааст."],
    ["Остальная награда монетами не начислена.", "The rest of the reward in coins was not granted.", "Mukofotning qolgan qismi tangalarda berilmadi.", "Il resto della ricompensa in monete non è stato assegnato.", "O restante da recompensa em moedas não foi concedido.", "Боқимондаи мукофот бо танга дода нашуд."],
    ["Свиток удвоения: ×2 к итоговой награде.", "Scroll of Doubling: ×2 to the final reward.", "Ikkilantirish o‘rami: yakuniy mukofotga ×2.", "Pergamena del raddoppio: ×2 alla ricompensa finale.", "Pergaminho da duplicação: ×2 na recompensa final.", "Тумори дучанд: ×2 ба мукофоти ниҳоӣ."],
    ["Достигнут дневной лимит монет. Остальная награда монетами не начислена.", "Daily coin limit reached. The rest of the reward in coins was not granted.", "Kunlik tanga chegarasiga yetildi. Mukofotning qolgan qismi tangalarda berilmadi.", "Limite giornaliero di monete raggiunto. Il resto della ricompensa in monete non è stato assegnato.", "Limite diário de moedas atingido. O restante da recompensa em moedas não foi concedido.", "Ҳадди тангаҳои рӯзона расид. Боқимондаи мукофот бо танга дода нашуд."],
    ["Сервер вернул некорректный ответ. Проверь консоль main.py.", "The server returned an invalid response. Check the main.py console.", "Server noto‘g‘ri javob qaytardi. main.py konsolini tekshir.", "Il server ha restituito una risposta non valida. Controlla la console di main.py.", "O servidor retornou uma resposta inválida. Verifique o console do main.py.", "Сервер ҷавоби нодуруст баргардонд. Консоли main.py-ро санҷ."],
    ["Название должно содержать от 1 до 100 символов.", "The name must be 1 to 100 characters long.", "Nom 1 dan 100 belgigacha bo‘lishi kerak.", "Il nome deve contenere da 1 a 100 caratteri.", "O nome deve ter de 1 a 100 caracteres.", "Ном бояд аз 1 то 100 аломат дошта бошад."],
    ["Укажи цель задания (до 300 символов).", "Specify the task goal (up to 300 characters).", "Vazifa maqsadini kiriting (300 belgigacha).", "Indica l’obiettivo dell’attività (fino a 300 caratteri).", "Informe a meta da tarefa (até 300 caracteres).", "Ҳадафи вазифаро нишон деҳ (то 300 аломат)."],
    ["Описание не должно превышать 2000 символов.", "The description must not exceed 2000 characters.", "Tavsif 2000 belgidan oshmasligi kerak.", "La descrizione non deve superare i 2000 caratteri.", "A descrição não deve exceder 2000 caracteres.", "Тавсиф набояд аз 2000 аломат зиёд бошад."],
    ["Описание слишком длинное.", "The description is too long.", "Tavsif juda uzun.", "La descrizione è troppo lunga.", "A descrição é muito longa.", "Тавсиф хеле дароз аст."],
    ["Задание не найдено.", "Task not found.", "Vazifa topilmadi.", "Attività non trovata.", "Tarefa não encontrada.", "Вазифа ёфт нашуд."],
    ["Проверь название задания.", "Check the task name.", "Vazifa nomini tekshir.", "Controlla il nome dell’attività.", "Verifique o nome da tarefa.", "Номи вазифаро санҷ."],
    ["Проверь цель задания.", "Check the task goal.", "Vazifa maqsadini tekshir.", "Controlla l’obiettivo dell’attività.", "Verifique a meta da tarefa.", "Ҳадафи вазифаро санҷ."],
    ["Неверный статус.", "Invalid status.", "Noto‘g‘ri holat.", "Stato non valido.", "Status inválido.", "Ҳолати нодуруст."],
    ["Review не должен превышать 5000 символов.", "Review must not exceed 5000 characters.", "Review 5000 belgidan oshmasligi kerak.", "La Review non deve superare i 5000 caratteri.", "A Review não deve exceder 5000 caracteres.", "Review набояд аз 5000 аломат зиёд бошад."],
    ["Введи название задания (до 100 символов).", "Enter a task name (up to 100 characters).", "Vazifa nomini kiriting (100 belgigacha).", "Inserisci il nome dell’attività (fino a 100 caratteri).", "Digite o nome da tarefa (até 100 caracteres).", "Номи вазифаро ворид кун (то 100 аломат)."],
    ["Неверная сложность задания.", "Invalid task difficulty.", "Vazifa qiyinligi noto‘g‘ri.", "Difficoltà dell’attività non valida.", "Dificuldade da tarefa inválida.", "Душвории вазифа нодуруст аст."],
    ["Неверная длительность задания.", "Invalid task duration.", "Vazifa davomiyligi noto‘g‘ri.", "Durata dell’attività non valida.", "Duração da tarefa inválida.", "Давомнокии вазифа нодуруст аст."],
    ["Время задания истекло. Награда не начислена.", "The task time has expired. No reward granted.", "Vazifa vaqti tugadi. Mukofot berilmadi.", "Il tempo dell’attività è scaduto. Nessuna ricompensa.", "O tempo da tarefa acabou. Nenhuma recompensa concedida.", "Вақти вазифа гузашт. Мукофот дода нашуд."],
    ["Предмет не найден.", "Item not found.", "Buyum topilmadi.", "Oggetto non trovato.", "Item não encontrado.", "Ашё ёфт нашуд."],
    ["Недостаточно монет.", "Not enough coins.", "Tangalar yetarli emas.", "Monete insufficienti.", "Moedas insuficientes.", "Тангаҳо кифоя нест."],
    ["Тема не найдена.", "Theme not found.", "Mavzu topilmadi.", "Tema non trovato.", "Tema não encontrado.", "Мавзӯъ ёфт нашуд."],
    ["Предмет не найден в инвентаре.", "Item not found in inventory.", "Buyum inventarda topilmadi.", "Oggetto non trovato nell’inventario.", "Item não encontrado no inventário.", "Ашё дар инвентар ёфт нашуд."],
    ["Неизвестный предмет.", "Unknown item.", "Noma’lum buyum.", "Oggetto sconosciuto.", "Item desconhecido.", "Ашёи номаълум."],
    ["Этот предмет нельзя использовать таким способом.", "This item can’t be used that way.", "Bu buyumni bunday ishlatib bo‘lmaydi.", "Questo oggetto non può essere usato in questo modo.", "Este item não pode ser usado dessa forma.", "Ин ашёро бо ин тарз истифода бурдан мумкин нест."],
    ["Это не артефакт.", "This is not an artifact.", "Bu artefakt emas.", "Questo non è un artefatto.", "Isto não é um artefato.", "Ин артефакт нест."],
    ["Артефакт уже экипирован.", "The artifact is already equipped.", "Artefakt allaqachon kiyilgan.", "L’artefatto è già equipaggiato.", "O artefato já está equipado.", "Артефакт аллакай пӯшида шудааст."],
    ["Все три слота заняты.", "All three slots are taken.", "Uchala slot ham band.", "Tutti e tre gli slot sono occupati.", "Os três slots estão ocupados.", "Ҳар се ҷой банд аст."],
    ["Сундук не найден.", "Chest not found.", "Sandiq topilmadi.", "Forziere non trovato.", "Baú não encontrado.", "Сандуқ ёфт нашуд."],
    ["Это не сундук.", "This is not a chest.", "Bu sandiq emas.", "Questo non è un forziere.", "Isto não é um baú.", "Ин сандуқ нест."],
    ["Это звание ещё не открыто.", "This title isn’t unlocked yet.", "Bu unvon hali ochilmagan.", "Questo titolo non è ancora sbloccato.", "Este título ainda não foi desbloqueado.", "Ин унвон ҳанӯз кушода нашудааст."],
    ["Имя должно содержать от 1 до 30 символов.", "The name must be 1 to 30 characters long.", "Ism 1 dan 30 belgigacha bo‘lishi kerak.", "Il nome deve contenere da 1 a 30 caratteri.", "O nome deve ter de 1 a 30 caracteres.", "Ном бояд аз 1 то 30 аломат дошта бошад."],
    ["Сначала начни задание.", "Start a task first.", "Avval vazifani boshla.", "Inizia prima un’attività.", "Inicie uma tarefa primeiro.", "Аввал вазифа оғоз кун."],
    ["Сегодняшний подарок уже получен.", "Today’s gift has already been claimed.", "Bugungi sovg‘a allaqachon olingan.", "Il regalo di oggi è già stato ritirato.", "O presente de hoje já foi resgatado.", "Тӯҳфаи имрӯза аллакай гирифта шудааст."],
    ["Неизвестное действие.", "Unknown action.", "Noma’lum amal.", "Azione sconosciuta.", "Ação desconhecida.", "Амали номаълум."],
    ["Произошла ошибка сервера.", "A server error occurred.", "Server xatosi yuz berdi.", "Si è verificato un errore del server.", "Ocorreu um erro no servidor.", "Хатои сервер рух дод."]
];

// Регулярные правила для строк с числами и именами.
// Каждый шаблон: [RegExp, { en: fn, uz: fn, it: fn, pt: fn, tg: fn }]
const I18N_PATTERNS = [
    [/^Уровень (\d+)$/, { en: n => `Level ${n}`, uz: n => `${n}-daraja`, it: n => `Livello ${n}`, pt: n => `Nível ${n}`, tg: n => `Сатҳи ${n}` }],
    [/^УР\. (\d+)$/, { en: n => `LV. ${n}`, uz: n => `DAR. ${n}`, it: n => `LIV. ${n}`, pt: n => `NÍV. ${n}`, tg: n => `САТҲ ${n}` }],
    [/^Разворот (\d+) из (\d+)$/, {
        en: (a, b) => `Spread ${a} of ${b}`, uz: (a, b) => `${a} / ${b}-yoyilma`,
        it: (a, b) => `Doppia pagina ${a} di ${b}`, pt: (a, b) => `Página dupla ${a} de ${b}`, tg: (a, b) => `Саҳифаҳо ${a} аз ${b}` }],
    [/^(\d+) минут$/, { en: n => `${n} minutes`, uz: n => `${n} daqiqa`, it: n => `${n} minuti`, pt: n => `${n} minutos`, tg: n => `${n} дақиқа` }],
    [/^(Лёгкое|Сложное) задание: от (\d+) до (\d+) минут\.$/, {
        en: (k, a, b) => `${k === "Лёгкое" ? "Easy" : "Hard"} task: ${a} to ${b} minutes.`,
        uz: (k, a, b) => `${k === "Лёгкое" ? "Oson" : "Qiyin"} vazifa: ${a} dan ${b} daqiqagacha.`,
        it: (k, a, b) => `Attività ${k === "Лёгкое" ? "facile" : "difficile"}: da ${a} a ${b} minuti.`,
        pt: (k, a, b) => `Tarefa ${k === "Лёгкое" ? "fácil" : "difícil"}: de ${a} a ${b} minutos.`,
        tg: (k, a, b) => `Вазифаи ${k === "Лёгкое" ? "осон" : "душвор"}: аз ${a} то ${b} дақиқа.` }],
    [/^Выбери одно из (\d+) готовых заданий$/, {
        en: n => `Choose one of ${n} ready-made tasks`, uz: n => `${n} ta tayyor vazifadan birini tanla`,
        it: n => `Scegli una delle ${n} attività pronte`, pt: n => `Escolha uma das ${n} tarefas prontas`, tg: n => `Яке аз ${n} вазифаи тайёрро интихоб кун` }],
    [/^Базовая награда: (\d+) монет и (\d+) EXP\.$/, {
        en: (a, b) => `Base reward: ${a} coins and ${b} EXP.`, uz: (a, b) => `Asosiy mukofot: ${a} tanga va ${b} EXP.`,
        it: (a, b) => `Ricompensa base: ${a} monete e ${b} EXP.`, pt: (a, b) => `Recompensa base: ${a} moedas e ${b} EXP.`, tg: (a, b) => `Мукофоти асосӣ: ${a} танга ва ${b} EXP.` }],
    [/^Бонус монет: \+(\d+)%\. Бонус EXP: \+(\d+)%\.$/, {
        en: (a, b) => `Coin bonus: +${a}%. EXP bonus: +${b}%.`, uz: (a, b) => `Tanga bonusi: +${a}%. EXP bonusi: +${b}%.`,
        it: (a, b) => `Bonus monete: +${a}%. Bonus EXP: +${b}%.`, pt: (a, b) => `Bônus de moedas: +${a}%. Bônus de EXP: +${b}%.`, tg: (a, b) => `Бонуси танга: +${a}%. Бонуси EXP: +${b}%.` }],
    [/^Новый уровень! Теперь уровень (\d+)\.$/, {
        en: n => `New level! You are now level ${n}.`, uz: n => `Yangi daraja! Endi ${n}-darajasan.`,
        it: n => `Nuovo livello! Ora sei al livello ${n}.`, pt: n => `Novo nível! Agora você está no nível ${n}.`, tg: n => `Сатҳи нав! Акнун сатҳи ${n}.` }],
    [/^Новый уровень: (\d+)! Звание: (.+)$/, {
        en: (n, t) => `New level: ${n}! Title: ${t}`, uz: (n, t) => `Yangi daraja: ${n}! Unvon: ${t}`,
        it: (n, t) => `Nuovo livello: ${n}! Titolo: ${t}`, pt: (n, t) => `Novo nível: ${n}! Título: ${t}`, tg: (n, t) => `Сатҳи нав: ${n}! Унвон: ${t}` }],
    [/^Новый уровень! Открыто звание: (.+)$/, {
        en: t => `New level! Title unlocked: ${t}`, uz: t => `Yangi daraja! Unvon ochildi: ${t}`,
        it: t => `Nuovo livello! Titolo sbloccato: ${t}`, pt: t => `Novo nível! Título desbloqueado: ${t}`, tg: t => `Сатҳи нав! Унвон кушода шуд: ${t}` }],
    [/^Время задания «(.+)» вышло\. Награда не начислена\.$/, {
        en: n => `Time for task “${n}” has run out. No reward granted.`, uz: n => `«${n}» vazifasi vaqti tugadi. Mukofot berilmadi.`,
        it: n => `Il tempo per l’attività «${n}» è scaduto. Nessuna ricompensa.`, pt: n => `O tempo da tarefa «${n}» acabou. Nenhuma recompensa concedida.`, tg: n => `Вақти вазифаи «${n}» гузашт. Мукофот дода нашуд.` }],
    [/^Предмет «(.+)» добавлен в инвентарь\.$/, {
        en: n => `Item “${n}” added to inventory.`, uz: n => `«${n}» buyumi inventarga qo‘shildi.`,
        it: n => `Oggetto «${n}» aggiunto all’inventario.`, pt: n => `Item «${n}» adicionado ao inventário.`, tg: n => `Ашёи «${n}» ба инвентар илова шуд.` }],
    [/^(.+) активировано на 30 минут\.$/, {
        en: n => `${n} activated for 30 minutes.`, uz: n => `${n} 30 daqiqaga faollashtirildi.`,
        it: n => `${n} attivato per 30 minuti.`, pt: n => `${n} ativado por 30 minutos.`, tg: n => `${n} барои 30 дақиқа фаъол шуд.` }],
    [/^Титул «(.+)» надет\.$/, {
        en: n => `Title “${n}” equipped.`, uz: n => `«${n}» unvoni kiyildi.`,
        it: n => `Titolo «${n}» equipaggiato.`, pt: n => `Título «${n}» equipado.`, tg: n => `Унвони «${n}» пӯшида шуд.` }],
    [/^Редкий артефакт: (.+)$/, {
        en: n => `Rare artifact: ${n}`, uz: n => `Noyob artefakt: ${n}`,
        it: n => `Artefatto raro: ${n}`, pt: n => `Artefato raro: ${n}`, tg: n => `Артефакти нодир: ${n}` }],
    [/^◈ \+(\d+) монет$/, { en: n => `◈ +${n} coins`, uz: n => `◈ +${n} tanga`, it: n => `◈ +${n} monete`, pt: n => `◈ +${n} moedas`, tg: n => `◈ +${n} танга` }]
];

// ---------------------------------------------------------------
// Движок перевода
// ---------------------------------------------------------------

const I18N_MAP = (() => {
    const map = new Map();
    const norm = text => text.replace(/\s+/g, " ").trim();

    I18N_ROWS.forEach(row => {
        const entry = {};
        I18N_LANGS.forEach((lang, index) => { entry[lang] = row[index + 1]; });
        map.set(norm(row[0]), entry);
    });

    map.norm = norm;
    return map;
})();

const CYRILLIC = /[А-Яа-яЁё]/;

function i18nLang() {
    return typeof state !== "undefined" && state && state.language ? state.language : "ru";
}

// Переводит одну строку (без внешних пробелов). Возвращает null, если перевода нет.
function i18nCore(core, lang) {
    if (lang === "ru" || !I18N_LANGS.includes(lang)) return null;

    // Цитаты в «ёлочках» переводим по содержимому.
    const quoted = core.match(/^«(.+)»$/s);
    if (quoted) {
        const inner = i18nCore(quoted[1], lang);
        return inner ? "«" + inner + "»" : null;
    }

    const direct = I18N_MAP.get(I18N_MAP.norm(core));
    if (direct && direct[lang]) return direct[lang];

    for (const [regex, forms] of I18N_PATTERNS) {
        const match = core.match(regex);
        if (!match) continue;

        // Имена предметов и званий внутри шаблонов тоже переводим.
        const args = match.slice(1).map(part => {
            if (/^\d+$/.test(part)) return part;
            return i18nCore(part, lang) || part;
        });

        return forms[lang](...args);
    }

    return null;
}

// Для скриптов: перевести произвольную строку на текущий язык.
function trText(text) {
    const lang = i18nLang();
    const match = String(text).match(/^(\s*)([\s\S]*?)(\s*)$/);
    const out = i18nCore(match[2], lang);
    return out ? match[1] + out + match[3] : text;
}

const i18nNodes = new WeakMap();     // текстовый узел -> {orig, out}
const i18nAttrs = new WeakMap();     // элемент -> {title:{orig,out}}
let i18nRunning = false;

function i18nTranslateNode(node, lang) {
    const record = i18nNodes.get(node);
    let orig;

    if (record && node.data === record.out) {
        orig = record.orig;                 // узел наш, текст не менялся
    } else {
        orig = node.data;                   // новый или изменённый приложением текст
    }

    if (!CYRILLIC.test(orig)) return;

    const match = orig.match(/^(\s*)([\s\S]*?)(\s*)$/);
    const translated = lang === "ru" ? null : i18nCore(match[2], lang);
    const target = translated ? match[1] + translated + match[3] : orig;

    if (target !== node.data) node.data = target;

    i18nNodes.set(node, { orig: orig, out: target });
}

function translateDOM(root = document.body) {
    if (i18nRunning || typeof state === "undefined" || !state) return;

    i18nRunning = true;

    try {
        const lang = i18nLang();
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
            acceptNode(node) {
                const tag = node.parentElement && node.parentElement.tagName;
                return tag === "SCRIPT" || tag === "STYLE" || tag === "TEXTAREA"
                    ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
            }
        });

        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach(node => i18nTranslateNode(node, lang));

        // Подсказки (title) у кнопок.
        root.querySelectorAll("[title]").forEach(element => {
            const current = element.getAttribute("title");
            const record = (i18nAttrs.get(element) || {}).title;
            const orig = record && current === record.out ? record.orig : current;

            if (!CYRILLIC.test(orig)) return;

            const out = (lang === "ru" ? null : i18nCore(orig.trim(), lang)) || orig;

            if (out !== current) element.setAttribute("title", out);

            i18nAttrs.set(element, { title: { orig: orig, out: out } });
        });

        if (document.title && CYRILLIC.test(document.title) && lang !== "ru") {
            document.title = "LastSecond";
        }
    } finally {
        i18nRunning = false;
    }
}

// Следим за любыми изменениями страницы (новые карточки, уведомления, окна).
let i18nScheduled = false;

new MutationObserver(() => {
    if (i18nRunning || i18nScheduled) return;

    i18nScheduled = true;

    requestAnimationFrame(() => {
        i18nScheduled = false;
        translateDOM();
    });
}).observe(document.body, { childList: true, subtree: true, characterData: true });
