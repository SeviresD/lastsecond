// Переводы вкладки достижений: uz, it, pt, tg (ru и en лежат в achievements.js / main.py).
// Порядок названий совпадает с порядком достижений в каталоге (main.py).

const ACH_TEXT_EXTRA = {
    uz: {
        eyebrow: "SENING YO‘LING", heading: "Yutuqlar", title: "Yutuqlar", opened: "Ochilgan", of: "dan",
        all: "Hammasi", easy: "Oson", medium: "O‘rta", hard: "Qiyin", done: "Olingan",
        diffEasy: "Oson", diffMedium: "O‘rta", diffHard: "Qiyin",
        progress: "Jarayon", gotAt: "Olingan", reward: "Mukofot",
        popup: "Yutuq olindi!", empty: "Bu toifada hozircha hech narsa yo‘q.",
        intro: "Vazifalarni bajar, tangalar to‘pla va mukofotlarni och — har bir yutuq uchun bonus beriladi.",
        giftEyebrow: "KUNLIK SOVG‘A", giftTitle: "Seni sovg‘a kutmoqda!",
        giftSub: "Har kuni kir: ketma-ket kunlar yutuqlar olib keladi.",
        giftOpen: "Sovg‘ani ochish", giftTake: "Ajoyib!", giftOpened: "Sovg‘a olindi!",
        giftBack: "Yangi sovg‘a uchun ertaga qayt.", streak: "Seriya", days: "kun", coins: "tanga", giftBtn: "Kunlik sovg‘a"
    },
    it: {
        eyebrow: "IL TUO CAMMINO", heading: "Obiettivi", title: "Obiettivi", opened: "Sbloccati", of: "di",
        all: "Tutti", easy: "Facili", medium: "Medi", hard: "Difficili", done: "Sbloccati",
        diffEasy: "Facile", diffMedium: "Medio", diffHard: "Difficile",
        progress: "Progresso", gotAt: "Sbloccato", reward: "Ricompensa",
        popup: "Obiettivo sbloccato!", empty: "Per ora non c’è nulla in questa categoria.",
        intro: "Completa le attività, accumula monete e apri ricompense: ogni obiettivo dà un bonus.",
        giftEyebrow: "REGALO GIORNALIERO", giftTitle: "Ti aspetta un regalo!",
        giftSub: "Torna ogni giorno: una serie di giorni sblocca obiettivi.",
        giftOpen: "Apri il regalo", giftTake: "Fantastico!", giftOpened: "Regalo ricevuto!",
        giftBack: "Torna domani per un nuovo regalo.", streak: "Serie", days: "gg", coins: "monete", giftBtn: "Regalo giornaliero"
    },
    pt: {
        eyebrow: "SEU CAMINHO", heading: "Conquistas", title: "Conquistas", opened: "Desbloqueadas", of: "de",
        all: "Todas", easy: "Fáceis", medium: "Médias", hard: "Difíceis", done: "Desbloqueadas",
        diffEasy: "Fácil", diffMedium: "Média", diffHard: "Difícil",
        progress: "Progresso", gotAt: "Desbloqueada", reward: "Recompensa",
        popup: "Conquista desbloqueada!", empty: "Ainda não há nada nesta categoria.",
        intro: "Conclua tarefas, junte moedas e abra recompensas — cada conquista dá um bônus.",
        giftEyebrow: "PRESENTE DIÁRIO", giftTitle: "Um presente espera por você!",
        giftSub: "Volte todos os dias: uma sequência de dias desbloqueia conquistas.",
        giftOpen: "Abrir presente", giftTake: "Ótimo!", giftOpened: "Presente recebido!",
        giftBack: "Volte amanhã para um novo presente.", streak: "Sequência", days: "d.", coins: "moedas", giftBtn: "Presente diário"
    },
    tg: {
        eyebrow: "РОҲИ ТУ", heading: "Дастовардҳо", title: "Дастовардҳо", opened: "Кушодашуда", of: "аз",
        all: "Ҳама", easy: "Осон", medium: "Миёна", hard: "Душвор", done: "Гирифташуда",
        diffEasy: "Осон", diffMedium: "Миёна", diffHard: "Душвор",
        progress: "Пешрафт", gotAt: "Гирифта шуд", reward: "Мукофот",
        popup: "Дастовард гирифта шуд!", empty: "Дар ин категория ҳоло чизе нест.",
        intro: "Вазифаҳоро иҷро кун, танга ҷамъ кун ва мукофотҳоро кушо — барои ҳар дастовард бонус дода мешавад.",
        giftEyebrow: "ТӮҲФАИ ҲАРРӮЗА", giftTitle: "Тӯҳфа туро интизор аст!",
        giftSub: "Ҳар рӯз ворид шав: рӯзҳои пай дар пай дастовард меоранд.",
        giftOpen: "Кушодани тӯҳфа", giftTake: "Олӣ!", giftOpened: "Тӯҳфа гирифта шуд!",
        giftBack: "Барои тӯҳфаи нав фардо баргард.", streak: "Силсила", days: "рӯз", coins: "танга", giftBtn: "Тӯҳфаи ҳаррӯза"
    }
};

const ACH_I18N = {
    uz: [
        ["Birinchi qadam", "Birinchi vazifani bajar."], ["Taqdir sovg‘asi", "Birinchi kunlik sovg‘ani ol."],
        ["Birinchi xarid", "Do‘konda istalgan buyumni sotib ol."], ["Yozuv daftari", "Daftarga birinchi yozuvni qo‘sh."],
        ["Qizish", "5 ta oson vazifani bajar."], ["O‘syapmiz!", "2-darajaga yet."],
        ["Alkimyogar", "Birinchi iksirni ich."], ["Xazina ovchisi", "Birinchi sandiqni och."],
        ["Qahramon jihozi", "Birinchi artefaktni kiy."], ["Tanishuv", "Qahramoningga ism qo‘y."],
        ["Mulohaza", "Birinchi Review’ni saqla."], ["Mehnatkash", "10 ta vazifani bajar."],
        ["Toblanish", "5 ta qiyin vazifani bajar."], ["Ketma-ket uch kun", "Sovg‘ani ketma-ket 3 kun ol."],
        ["Tajribali yo‘lovchi", "5-darajaga yet."], ["Xaridor", "5 ta buyum sotib ol."],
        ["Xazina izlovchi", "5 ta sandiqni och."], ["Ijrochi", "Daftardagi 5 ta yozuvni «Bajarildi» deb belgila."],
        ["Modachi", "Yangi mavzu sotib ol."], ["Hamyon to‘ldi", "Bir vaqtning o‘zida 500 tanga to‘pla."],
        ["Iksirlar ustasi", "5 ta iksirni ich."], ["Intizom afsonasi", "50 ta vazifani bajar."],
        ["Temir iroda", "25 ta qiyin vazifani bajar."], ["Olov haftasi", "Sovg‘ani ketma-ket 7 kun ol."],
        ["Matonat oyi", "Sovg‘ani ketma-ket 30 kun ol."], ["Qahramon", "15-darajaga yet."],
        ["O‘z ishi ustasi", "30-darajaga yet."], ["Oltin zaxira", "Bir vaqtning o‘zida 1500 tanga to‘pla."],
        ["Ranglar posboni", "4 ta mavzu sotib ol."], ["Maqsadlar posboni", "Daftardagi 25 ta yozuvni «Bajarildi» deb belgila."]
    ],
    it: [
        ["Primo passo", "Completa la tua prima attività."], ["Dono del destino", "Ritira il primo regalo giornaliero."],
        ["Primo acquisto", "Compra un oggetto qualsiasi nel negozio."], ["Taccuino", "Aggiungi la prima voce al taccuino."],
        ["Riscaldamento", "Completa 5 attività facili."], ["Si cresce!", "Raggiungi il livello 2."],
        ["Alchimista", "Bevi la tua prima pozione."], ["Cacciatore di tesori", "Apri il tuo primo forziere."],
        ["Equipaggiamento", "Equipaggia il tuo primo artefatto."], ["Piacere di conoscerti", "Dai un nome al tuo eroe."],
        ["Riflessione", "Salva la tua prima Review."], ["Gran lavoratore", "Completa 10 attività."],
        ["Tempra", "Completa 5 attività difficili."], ["Tre giorni di fila", "Ritira il regalo per 3 giorni di fila."],
        ["Viaggiatore esperto", "Raggiungi il livello 5."], ["Acquirente", "Compra 5 oggetti."],
        ["Cercatore di tesori", "Apri 5 forzieri."], ["Esecutore", "Segna 5 voci del taccuino come «Fatto»."],
        ["Alla moda", "Compra un nuovo tema."], ["Portafoglio gonfio", "Possiedi 500 monete contemporaneamente."],
        ["Maestro delle pozioni", "Bevi 5 pozioni."], ["Leggenda della disciplina", "Completa 50 attività."],
        ["Volontà di ferro", "Completa 25 attività difficili."], ["Settimana di fuoco", "Ritira il regalo per 7 giorni di fila."],
        ["Mese di costanza", "Ritira il regalo per 30 giorni di fila."], ["Eroe", "Raggiungi il livello 15."],
        ["Maestro del mestiere", "Raggiungi il livello 30."], ["Riserva d’oro", "Possiedi 1500 monete contemporaneamente."],
        ["Custode delle tonalità", "Compra 4 temi."], ["Custode degli obiettivi", "Segna 25 voci del taccuino come «Fatto»."]
    ],
    pt: [
        ["Primeiro passo", "Conclua sua primeira tarefa."], ["Presente do destino", "Resgate o primeiro presente diário."],
        ["Primeira compra", "Compre qualquer item na loja."], ["Caderno", "Adicione a primeira anotação ao caderno."],
        ["Aquecimento", "Conclua 5 tarefas fáceis."], ["Crescendo!", "Alcance o nível 2."],
        ["Alquimista", "Beba sua primeira poção."], ["Caçador de tesouros", "Abra seu primeiro baú."],
        ["Equipamento do herói", "Equipe seu primeiro artefato."], ["Prazer em conhecer", "Dê um nome ao seu herói."],
        ["Reflexão", "Salve seu primeiro Review."], ["Trabalhador", "Conclua 10 tarefas."],
        ["Têmpera", "Conclua 5 tarefas difíceis."], ["Três dias seguidos", "Resgate o presente por 3 dias seguidos."],
        ["Viajante experiente", "Alcance o nível 5."], ["Comprador", "Compre 5 itens."],
        ["Caçador de baús", "Abra 5 baús."], ["Executor", "Marque 5 anotações do caderno como «Feito»."],
        ["Estiloso", "Compre um novo tema."], ["Carteira cheia", "Tenha 500 moedas ao mesmo tempo."],
        ["Mestre das poções", "Beba 5 poções."], ["Lenda da disciplina", "Conclua 50 tarefas."],
        ["Vontade de ferro", "Conclua 25 tarefas difíceis."], ["Semana de fogo", "Resgate o presente por 7 dias seguidos."],
        ["Mês de determinação", "Resgate o presente por 30 dias seguidos."], ["Herói", "Alcance o nível 15."],
        ["Mestre do ofício", "Alcance o nível 30."], ["Reserva de ouro", "Tenha 1500 moedas ao mesmo tempo."],
        ["Guardião das cores", "Compre 4 temas."], ["Guardião das metas", "Marque 25 anotações do caderno como «Feito»."]
    ],
    tg: [
        ["Қадами аввал", "Вазифаи аввалини худро иҷро кун."], ["Тӯҳфаи тақдир", "Тӯҳфаи ҳаррӯзаи аввалинро бигир."],
        ["Харидии аввал", "Дар мағоза ягон ашёро бихар."], ["Дафтарча", "Ба дафтарча сабти аввалинро илова кун."],
        ["Гармкунӣ", "5 вазифаи осонро иҷро кун."], ["Мерӯем!", "Ба сатҳи 2 бирас."],
        ["Алхимик", "Шарбати аввалини худро нӯш."], ["Шикорчии ганҷ", "Сандуқи аввалинро кушо."],
        ["Таҷҳизоти қаҳрамон", "Артефакти аввалинро пӯш."], ["Шиносоӣ", "Ба қаҳрамони худ ном гузор."],
        ["Мулоҳиза", "Review-и аввалинро захира кун."], ["Меҳнаткаш", "10 вазифаро иҷро кун."],
        ["Тобоварӣ", "5 вазифаи душворро иҷро кун."], ["Се рӯз пай дар пай", "Тӯҳфаро 3 рӯз пай дар пай бигир."],
        ["Сайёҳи ботаҷриба", "Ба сатҳи 5 бирас."], ["Харидор", "5 ашёро бихар."],
        ["Ганҷҷӯ", "5 сандуқро кушо."], ["Иҷрокунанда", "5 сабти дафтарчаро «Иҷро шуд» гузор."],
        ["Модапараст", "Мавзӯи нав бихар."], ["Ҳамён пур шуд", "Ҳамзамон 500 танга ҷамъ кун."],
        ["Устоди шарбатҳо", "5 шарбатро нӯш."], ["Афсонаи интизом", "50 вазифаро иҷро кун."],
        ["Иродаи оҳанин", "25 вазифаи душворро иҷро кун."], ["Ҳафтаи оташ", "Тӯҳфаро 7 рӯз пай дар пай бигир."],
        ["Моҳи собитқадамӣ", "Тӯҳфаро 30 рӯз пай дар пай бигир."], ["Қаҳрамон", "Ба сатҳи 15 бирас."],
        ["Устоди кор", "Ба сатҳи 30 бирас."], ["Захираи тиллоӣ", "Ҳамзамон 1500 танга ҷамъ кун."],
        ["Посбони рангҳо", "4 мавзӯъро бихар."], ["Посбони ҳадафҳо", "25 сабти дафтарчаро «Иҷро шуд» гузор."]
    ]
};
