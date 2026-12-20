
from flask import Flask, render_template, request, jsonify
import sqlite3
import json
import random
import time
import threading
import hmac
import secrets
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo

app = Flask(__name__)


import os
import shutil



BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DEFAULT_DB_NAME = os.path.join(BASE_DIR, "lastsecond.db")
DB_NAME = os.environ.get("DATABASE_PATH", DEFAULT_DB_NAME)

# На хостинге база может храниться на отдельном постоянном диске.
# При первом запуске переносим туда исходную базу проекта, если она есть.
if DB_NAME != DEFAULT_DB_NAME:
    os.makedirs(os.path.dirname(DB_NAME), exist_ok=True)
    if not os.path.exists(DB_NAME) and os.path.exists(DEFAULT_DB_NAME):
        shutil.copy2(DEFAULT_DB_NAME, DB_NAME)
# ==========================================
# ПРЕМИУМ-ВАЛЮТА «ЛУННЫЕ КРИСТАЛЛЫ» (покупается за реальные деньги)
# ==========================================
# Как игрок платит — задаётся переменными окружения:
#   PAY_CONTACT_URL   — общая ссылка для оплаты/связи (Telegram, Boosty, Ko-fi...)
#   PAY_LINK_GEMS_S / _M / _L / _XL — отдельная ссылка на оплату каждого пакета (необязательно)
#   PAY_CURRENCY      — подпись валюты цены (по умолчанию «сум»)
#   WEBHOOK_SECRET    — секрет для автоматического зачисления от платёжной системы
# После оплаты игрок получает код (python make_codes.py 330 1) и вводит его на сайте.
PAY_CONTACT_URL = os.environ.get("PAY_CONTACT_URL", "").strip()
PAY_CURRENCY = os.environ.get("PAY_CURRENCY", "сум").strip()
WEBHOOK_SECRET = os.environ.get("WEBHOOK_SECRET", "").strip()

# Цены меняй здесь: price — цена в реальной валюте, gems — кристаллы, bonus — бонус сверху.
GEM_PACKS = [
    {"id": "gems_s",  "gems": 100,  "bonus": 0,   "price": 10000,  "tag": ""},
    {"id": "gems_m",  "gems": 300,  "bonus": 30,  "price": 25000,  "tag": "popular"},
    {"id": "gems_l",  "gems": 700,  "bonus": 100, "price": 50000,  "tag": ""},
    {"id": "gems_xl", "gems": 1600, "bonus": 300, "price": 100000, "tag": "best"},
]

# Что можно купить за кристаллы.
PREMIUM_ITEMS = [
    {"id": "coin_bag",    "icon": "👝", "price": 25},
    {"id": "potion_pack", "icon": "⚗️", "price": 40},
    {"id": "scroll_trio", "icon": "📜", "price": 45},
    {"id": "gem_chest",   "icon": "💠", "price": 60},
    {"id": "blessing",    "icon": "🌙", "price": 80},
]
AURAS = [
    {"id": "gold",   "icon": "🟡", "price": 120},
    {"id": "sakura", "icon": "🌸", "price": 150},
    {"id": "neon",   "icon": "🟣", "price": 150},
    {"id": "galaxy", "icon": "🌌", "price": 250},
]

FAILED_CODES = []  # времена неудачных вводов кода (защита от подбора)
STATE_LOCK = threading.RLock()
DAILY_LIMIT = 1500
TZ = ZoneInfo("Asia/Tashkent")


# Первый титул доступен сразу, остальные открываются каждые 5 уровней.
TITLES = [
    "Новичок", "Исследователь", "Мастер дисциплины", "Покоритель целей",
    "Опытный герой", "Ветеран", "Герой легенд", "Архимастер",
    "Легенда гильдии", "Владыка свершений", "Мифический герой",
    "Повелитель испытаний", "Мастер приключений", "Легендарный стратег",
    "Властелин времени", "Верховный чемпион", "Бессмертная легенда",
    "Бог свершений"
]
TITLE_LEVELS = [1] + list(range(5, 89, 5))
MAX_LEVEL = 88


ITEMS = [
    {"id": "wisdom", "name": "Зелье мудрости", "type": "potion",
     "icon": "🧪", "price": 180, "desc": "+50% к EXP за задания на 30 минут.", "effect": "exp"},
    {"id": "luck", "name": "Эликсир удачи", "type": "potion",
     "icon": "🍀", "price": 180, "desc": "+50% к монетам за задания на 30 минут.", "effect": "coins"},
    {"id": "collector", "name": "Амулет собирателя", "type": "artifact",
     "icon": "📿", "price": 420, "desc": "+15% к получаемым монетам. Пассивный бонус.", "bonus": "coins"},
    {"id": "insight", "name": "Кольцо прозрения", "type": "artifact",
     "icon": "💍", "price": 420, "desc": "+15% к получаемому опыту. Пассивный бонус.", "bonus": "exp"},
    {"id": "focus", "name": "Кристалл концентрации", "type": "artifact",
     "icon": "🔮", "price": 650, "desc": "+10% к монетам и EXP. Пассивный бонус.", "bonus": "both"},
    {"id": "chest", "name": "Деревянный сундук", "type": "chest",
     "icon": "🧰", "price": 250, "desc": "Случайная награда: монеты, опыт или предмет.", "rarity": "common"},
    {"id": "royal_chest", "name": "Королевский сундук", "type": "chest",
     "icon": "🗝️", "price": 700, "desc": "Больше шансов на ценные награды и артефакты.", "rarity": "rare"},
    {"id": "double", "name": "Свиток удвоения", "type": "boost",
     "icon": "📜", "price": 350, "desc": "Удваивает итоговую награду за следующее задание.", "effect": "double"},
    {"id": "hourglass", "name": "Песочные часы", "type": "boost",
     "icon": "⌛", "price": 220, "desc": "Добавляют 10 минут к таймеру активного задания.", "effect": "time"}
]


def today_key():
    return datetime.now(TZ).strftime("%Y-%m-%d")


def fresh_state():
    return {
        "name": "Путник",
        "coins": 0,
        "dailyEarned": 0,
        "dailyDate": today_key(),
        "level": 1,
        "exp": 0,
        "totalExp": 0,
        "completed": 0,
        "tasks": [],
        "notebookTasks": [],
        "inventory": [],
        "effects": [],
        "equipped": [None, None, None],
        "title": "Новичок",
        "unlockedTitles": ["Новичок"],
        "nextItemId": 1,
        "theme": "sakura",
        "ownedThemes": ["sakura", "sunset"],
        "gems": 0,
        "gemsBought": 0,
        "supporter": False,
        "ownedAuras": [],
        "aura": "",
        "language": "ru",
        "font": "modern"
    }




def connect_db():
    return sqlite3.connect(DB_NAME)


def init_db():
    con = connect_db()
    cur = con.cursor()

    cur.execute("""
        CREATE TABLE IF NOT EXISTS player (
            id INTEGER PRIMARY KEY,
            data TEXT NOT NULL
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS codes (
            code TEXT PRIMARY KEY,
            gems INTEGER NOT NULL,
            note TEXT DEFAULT '',
            created_at INTEGER NOT NULL,
            used_at INTEGER
        )
    """)

    cur.execute("SELECT data FROM player WHERE id = 1")
    row = cur.fetchone()

    if row is None:
        cur.execute(
            "INSERT INTO player (id, data) VALUES (1, ?)",
            (json.dumps(fresh_state(), ensure_ascii=False),)
        )

    con.commit()
    con.close()


def get_state():
    con = connect_db()
    cur = con.cursor()
    cur.execute("SELECT data FROM player WHERE id = 1")
    row = cur.fetchone()
    con.close()

    if row:
        state = json.loads(row[0])
    else:
        state = fresh_state()

    # Добавляем новые поля старым сохранениям.
    state.setdefault("notebookTasks", [])
    state.setdefault("ownedThemes", ["sakura", "sunset"])
    state.setdefault("language", "ru")
    state.setdefault("gems", 0)
    state.setdefault("gemsBought", 0)
    state.setdefault("supporter", False)
    state.setdefault("ownedAuras", [])
    state.setdefault("aura", "")
    state.pop("donated", None)
    # Бесплатные темы — Сакура и Закат. Купленные темы (в т.ч. Океан и Изумруд)
    # больше не сбрасываются при каждой загрузке.
    state["ownedThemes"] = list(dict.fromkeys(state["ownedThemes"]))
    for free_theme in ("sakura", "sunset"):
        if free_theme not in state["ownedThemes"]:
            state["ownedThemes"].append(free_theme)
    if state.get("theme") not in state["ownedThemes"]:
        state["theme"] = "sakura"

    # Обновляем старые сохранения под новую систему уровней и титулов.
    state["level"] = min(MAX_LEVEL, max(1, int(state.get("level", 1))))
    unlocked = [
        title for title, required_level in zip(TITLES, TITLE_LEVELS)
        if state["level"] >= required_level
    ]
    state["unlockedTitles"] = unlocked
    # Пустое звание ("") — игрок сам снял титул, не сбрасываем его.
    if state.get("title") != "" and state.get("title") not in unlocked:
        state["title"] = unlocked[-1]
    if state["level"] >= MAX_LEVEL:
        state["exp"] = 0

    # Новый день в Ташкенте: обновляем дневной лимит.
    today = today_key()

    # В полночь сбрасывается только дневной лимит. Сами монеты остаются.
    if state.get("dailyDate") != today:
        state["dailyEarned"] = 0
        state["dailyDate"] = today

    # Ежедневный подарок и достижения (поля для старых сохранений).
    state.setdefault("giftDate", "")
    state.setdefault("giftStreak", 0)
    state.setdefault("achievements", {})
    state.setdefault("stats", {})
    state["giftAvailable"] = state.get("giftDate") != today

    # Удаляем завершившиеся эффекты.
    now = int(time.time() * 1000)
    state["effects"] = [
        effect for effect in state.get("effects", [])
        if effect.get("endAt", 0) > now
    ]

    save_state(state)
    return state


def save_state(state):
    check_achievements(state)
    con = connect_db()
    cur = con.cursor()

    cur.execute(
        "UPDATE player SET data = ? WHERE id = 1",
        (json.dumps(state, ensure_ascii=False),)
    )

    con.commit()
    con.close()


def item_by_id(item_id):
    for item in ITEMS:
        if item["id"] == item_id:
            return item
    return None


def add_coins(state, amount):
    """Начисляет монеты, не позволяя заработать больше дневного лимита."""
    remaining = max(0, DAILY_LIMIT - state["dailyEarned"])
    received = min(max(0, amount), remaining)

    state["coins"] += received
    state["dailyEarned"] += received

    return received


def add_exp(state, amount):
    if state["level"] >= MAX_LEVEL:
        return 0

    state["totalExp"] += amount
    state["exp"] += amount

    levels = 0

    while state["level"] < MAX_LEVEL:
        needed = state["level"] * 200

        if state["exp"] < needed:
            break

        state["exp"] -= needed
        state["level"] += 1
        levels += 1

        # Новый титул выдаётся только на контрольных уровнях.
        if state["level"] in TITLE_LEVELS:
            title_index = TITLE_LEVELS.index(state["level"])
            title = TITLES[title_index]

            if title not in state["unlockedTitles"]:
                state["unlockedTitles"].append(title)

            state["title"] = title

    if state["level"] >= MAX_LEVEL:
        state["exp"] = 0

    return levels


def bonus_percent(state, kind):
    bonus = 0

    for uid in state["equipped"]:
        if uid is None:
            continue

        entry = next(
            (item for item in state["inventory"] if item["uid"] == uid),
            None
        )

        if entry is None:
            continue

        item = item_by_id(entry["itemId"])

        if item and item["type"] == "artifact":
            if item.get("bonus") == kind:
                bonus += 15
            elif item.get("bonus") == "both":
                bonus += 10

    now = int(time.time() * 1000)

    for effect in state["effects"]:
        if effect["endAt"] > now and effect["kind"] == kind:
            bonus += 50

    return bonus


def find_inventory_item(state, uid):
    return next(
        (item for item in state["inventory"] if item["uid"] == uid),
        None
    )


def add_inventory_item(state, item_id):
    uid = "item_" + str(state["nextItemId"])
    state["nextItemId"] += 1
    state["inventory"].append({"uid": uid, "itemId": item_id})
    return uid


def grant_gems(state, amount):
    """Зачисляет купленные кристаллы и выдаёт статус «Поддержавший»."""
    state["gems"] = state.get("gems", 0) + amount
    state["gemsBought"] = state.get("gemsBought", 0) + amount
    state["supporter"] = True


# ==========================================
# ДОСТИЖЕНИЯ
# ==========================================

ACH_REWARDS = {
    "easy":   {"coins": 20,  "exp": 40,  "potions": 0},
    "medium": {"coins": 50,  "exp": 100, "potions": 0},
    "hard":   {"coins": 120, "exp": 250, "potions": 2},
}

# stat — показатель, который отслеживается, goal — нужное значение.
ACHIEVEMENTS = [
    # --- Лёгкие ---
    {"id": "first_step", "icon": "👣", "diff": "easy", "stat": "tasksDone", "goal": 1,
     "name": "Первый шаг", "desc": "Выполни своё первое задание.",
     "en": {"name": "First Step", "desc": "Complete your first task."}},
    {"id": "gift_first", "icon": "🎁", "diff": "easy", "stat": "giftsClaimed", "goal": 1,
     "name": "Подарок судьбы", "desc": "Забери первый ежедневный подарок.",
     "en": {"name": "Gift of Fate", "desc": "Claim your first daily gift."}},
    {"id": "first_purchase", "icon": "🛒", "diff": "easy", "stat": "itemsBought", "goal": 1,
     "name": "Первая покупка", "desc": "Купи любой предмет в магазине.",
     "en": {"name": "First Purchase", "desc": "Buy any item in the shop."}},
    {"id": "notebook_first", "icon": "📓", "diff": "easy", "stat": "notebookCreated", "goal": 1,
     "name": "Записная книжка", "desc": "Добавь первую запись в блокнот.",
     "en": {"name": "Notebook", "desc": "Add your first notebook entry."}},
    {"id": "easy_5", "icon": "🌱", "diff": "easy", "stat": "easyDone", "goal": 5,
     "name": "Разминка", "desc": "Выполни 5 лёгких заданий.",
     "en": {"name": "Warm-up", "desc": "Complete 5 easy tasks."}},
    {"id": "level_2", "icon": "⬆️", "diff": "easy", "stat": "level", "goal": 2,
     "name": "Растём!", "desc": "Достигни 2 уровня.",
     "en": {"name": "Growing!", "desc": "Reach level 2."}},
    {"id": "potion_first", "icon": "🧪", "diff": "easy", "stat": "potionsUsed", "goal": 1,
     "name": "Алхимик", "desc": "Выпей своё первое зелье.",
     "en": {"name": "Alchemist", "desc": "Drink your first potion."}},
    {"id": "chest_first", "icon": "🧰", "diff": "easy", "stat": "chestsOpened", "goal": 1,
     "name": "Охотник за сокровищами", "desc": "Открой первый сундук.",
     "en": {"name": "Treasure Hunter", "desc": "Open your first chest."}},
    {"id": "equip_first", "icon": "📿", "diff": "easy", "stat": "equips", "goal": 1,
     "name": "Экипировка героя", "desc": "Надень свой первый артефакт.",
     "en": {"name": "Hero's Gear", "desc": "Equip your first artifact."}},
    {"id": "rename", "icon": "✏️", "diff": "easy", "stat": "renamed", "goal": 1,
     "name": "Знакомство", "desc": "Придумай своему герою имя.",
     "en": {"name": "Nice to Meet You", "desc": "Give your hero a name."}},
    {"id": "review_first", "icon": "📝", "diff": "easy", "stat": "reviewsSaved", "goal": 1,
     "name": "Рефлексия", "desc": "Сохрани первый Review к записи.",
     "en": {"name": "Reflection", "desc": "Save your first Review."}},

    # --- Средние ---
    {"id": "tasks_10", "icon": "⚔️", "diff": "medium", "stat": "tasksDone", "goal": 10,
     "name": "Трудяга", "desc": "Выполни 10 заданий.",
     "en": {"name": "Hard Worker", "desc": "Complete 10 tasks."}},
    {"id": "hard_5", "icon": "🔥", "diff": "medium", "stat": "hardDone", "goal": 5,
     "name": "Закалка", "desc": "Выполни 5 сложных заданий.",
     "en": {"name": "Tempered", "desc": "Complete 5 hard tasks."}},
    {"id": "streak_3", "icon": "📅", "diff": "medium", "stat": "maxStreak", "goal": 3,
     "name": "Три дня подряд", "desc": "Забирай подарок 3 дня подряд.",
     "en": {"name": "Three in a Row", "desc": "Claim the gift 3 days in a row."}},
    {"id": "level_5", "icon": "🧭", "diff": "medium", "stat": "level", "goal": 5,
     "name": "Опытный путник", "desc": "Достигни 5 уровня.",
     "en": {"name": "Seasoned Traveler", "desc": "Reach level 5."}},
    {"id": "shopper_5", "icon": "🛍️", "diff": "medium", "stat": "itemsBought", "goal": 5,
     "name": "Покупатель", "desc": "Купи 5 предметов.",
     "en": {"name": "Shopper", "desc": "Buy 5 items."}},
    {"id": "chests_5", "icon": "🗝️", "diff": "medium", "stat": "chestsOpened", "goal": 5,
     "name": "Кладоискатель", "desc": "Открой 5 сундуков.",
     "en": {"name": "Treasure Seeker", "desc": "Open 5 chests."}},
    {"id": "notebook_done_5", "icon": "✅", "diff": "medium", "stat": "notebookDone", "goal": 5,
     "name": "Исполнитель", "desc": "Отметь 5 записей блокнота как «Сделано».",
     "en": {"name": "Achiever", "desc": "Mark 5 notebook entries as Done."}},
    {"id": "theme_first", "icon": "🎨", "diff": "medium", "stat": "themesBought", "goal": 1,
     "name": "Модник", "desc": "Купи новую тему оформления.",
     "en": {"name": "Trendsetter", "desc": "Buy a new theme."}},
    {"id": "wealth_500", "icon": "💰", "diff": "medium", "stat": "maxCoins", "goal": 500,
     "name": "Кошелёк потолстел", "desc": "Накопи 500 монет одновременно.",
     "en": {"name": "Fat Wallet", "desc": "Hold 500 coins at once."}},
    {"id": "potions_5", "icon": "⚗️", "diff": "medium", "stat": "potionsUsed", "goal": 5,
     "name": "Мастер зелий", "desc": "Выпей 5 зелий.",
     "en": {"name": "Potion Master", "desc": "Drink 5 potions."}},

    # --- Сложные ---
    {"id": "tasks_50", "icon": "🏆", "diff": "hard", "stat": "tasksDone", "goal": 50,
     "name": "Легенда дисциплины", "desc": "Выполни 50 заданий.",
     "en": {"name": "Legend of Discipline", "desc": "Complete 50 tasks."}},
    {"id": "hard_25", "icon": "🛡️", "diff": "hard", "stat": "hardDone", "goal": 25,
     "name": "Железная воля", "desc": "Выполни 25 сложных заданий.",
     "en": {"name": "Iron Will", "desc": "Complete 25 hard tasks."}},
    {"id": "streak_7", "icon": "🔥", "diff": "hard", "stat": "maxStreak", "goal": 7,
     "name": "Неделя огня", "desc": "Забирай подарок 7 дней подряд.",
     "en": {"name": "Week of Fire", "desc": "Claim the gift 7 days in a row."}},
    {"id": "streak_30", "icon": "🌟", "diff": "hard", "stat": "maxStreak", "goal": 30,
     "name": "Месяц стойкости", "desc": "Забирай подарок 30 дней подряд.",
     "en": {"name": "Month of Resolve", "desc": "Claim the gift 30 days in a row."}},
    {"id": "level_15", "icon": "🦸", "diff": "hard", "stat": "level", "goal": 15,
     "name": "Герой", "desc": "Достигни 15 уровня.",
     "en": {"name": "Hero", "desc": "Reach level 15."}},
    {"id": "level_30", "icon": "👑", "diff": "hard", "stat": "level", "goal": 30,
     "name": "Мастер своего дела", "desc": "Достигни 30 уровня.",
     "en": {"name": "Master of the Craft", "desc": "Reach level 30."}},
    {"id": "rich_1500", "icon": "💎", "diff": "hard", "stat": "maxCoins", "goal": 1500,
     "name": "Золотой запас", "desc": "Накопи 1500 монет одновременно.",
     "en": {"name": "Golden Reserve", "desc": "Hold 1500 coins at once."}},
    {"id": "themes_4", "icon": "🌈", "diff": "hard", "stat": "themesBought", "goal": 4,
     "name": "Хранитель оттенков", "desc": "Купи 4 темы оформления.",
     "en": {"name": "Keeper of Hues", "desc": "Buy 4 themes."}},
    {"id": "notebook_25", "icon": "📚", "diff": "hard", "stat": "notebookDone", "goal": 25,
     "name": "Хранитель целей", "desc": "Отметь 25 записей блокнота как «Сделано».",
     "en": {"name": "Keeper of Goals", "desc": "Mark 25 notebook entries as Done."}},
]

ACH_STATS = sorted({a["stat"] for a in ACHIEVEMENTS})


def bump(state, key, amount=1):
    stats = state.setdefault("stats", {})
    stats[key] = stats.get(key, 0) + amount


def stat_value(state, key):
    if key == "level":
        return state.get("level", 1)
    return state.get("stats", {}).get(key, 0)


def check_achievements(state):
    """Выдаёт новые достижения вместе с наградой. Вызывается при каждом сохранении."""
    stats = state.setdefault("stats", {})
    achievements = state.setdefault("achievements", {})

    stats["tasksDone"] = max(stats.get("tasksDone", 0), state.get("completed", 0))
    stats["maxCoins"] = max(stats.get("maxCoins", 0), state.get("coins", 0))

    changed = True

    while changed:
        changed = False

        for ach in ACHIEVEMENTS:
            if ach["id"] in achievements:
                continue

            if stat_value(state, ach["stat"]) < ach["goal"]:
                continue

            base = ACH_REWARDS[ach["diff"]]
            potions = [
                random.choice(["wisdom", "luck"])
                for _ in range(random.randint(1, base["potions"]))
            ] if base["potions"] else []

            # Монеты за достижение не зависят от дневного лимита.
            state["coins"] += base["coins"]
            levels = add_exp(state, base["exp"])

            for potion_id in potions:
                add_inventory_item(state, potion_id)

            stats["maxCoins"] = max(stats.get("maxCoins", 0), state["coins"])

            achievements[ach["id"]] = {
                "at": int(time.time() * 1000),
                "seen": False,
                "reward": {
                    "coins": base["coins"],
                    "exp": base["exp"],
                    "potions": potions,
                    "levels": levels
                }
            }
            changed = True

    # Текущие значения для полос прогресса.
    state["achStats"] = {key: stat_value(state, key) for key in ACH_STATS}


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/state")
def api_state():
    with STATE_LOCK:
        current_state = get_state()

    return jsonify({
        "ok": True,
        "state": current_state,
        "items": ITEMS,
        "titles": TITLES,
        "achievements": ACHIEVEMENTS,
        "premium": {
            "packs": [
                dict(pack, link=os.environ.get("PAY_LINK_" + pack["id"].upper(), "").strip() or PAY_CONTACT_URL)
                for pack in GEM_PACKS
            ],
            "items": PREMIUM_ITEMS,
            "auras": AURAS,
            "currency": PAY_CURRENCY
        },
        "dailyLimit": DAILY_LIMIT
    })


@app.route("/api/action", methods=["POST"])
def api_action():
    with STATE_LOCK:
        return handle_action()


def handle_action():
    data = request.get_json(silent=True) or {}
    action = data.get("action")
    state = get_state()
    now = int(time.time() * 1000)

    try:
        # ==========================================
        # СПИСОК ЗАДАНИЙ (БЛОКНОТ)
        # ==========================================

        # Создание нового задания в блокноте.
        if action == "create_notebook_task":
            name = str(data.get("name", "")).strip()
            goal = str(data.get("goal", "")).strip()
            description = str(data.get("description", "")).strip()

            if not name or len(name) > 100:
                return jsonify({
                    "ok": False,
                    "error": "Название должно содержать от 1 до 100 символов."
                })

            if not goal or len(goal) > 300:
                return jsonify({
                    "ok": False,
                    "error": "Укажи цель задания (до 300 символов)."
                })

            if len(description) > 2000:
                return jsonify({
                    "ok": False,
                    "error": "Описание не должно превышать 2000 символов."
                })

            task = {
                "id": str(int(time.time() * 1000)) + str(random.randint(100, 999)),
                "name": name,
                "goal": goal,
                "description": description,
                "status": "not_done",
                "review": "",
                "createdAt": now,
                "updatedAt": now
            }

            state["notebookTasks"].append(task)
            bump(state, "notebookCreated")
            save_state(state)

            return jsonify({"ok": True, "state": state, "task": task})

        # Изменение информации о задании.
        elif action == "update_notebook_task":
            task_id = str(data.get("id"))

            task = next(
                (item for item in state["notebookTasks"]
                 if str(item["id"]) == task_id),
                None
            )

            if task is None:
                return jsonify({"ok": False, "error": "Задание не найдено."})

            name = str(data.get("name", "")).strip()
            goal = str(data.get("goal", "")).strip()
            description = str(data.get("description", "")).strip()

            if not name or len(name) > 100:
                return jsonify({"ok": False, "error": "Проверь название задания."})

            if not goal or len(goal) > 300:
                return jsonify({"ok": False, "error": "Проверь цель задания."})

            if len(description) > 2000:
                return jsonify({"ok": False, "error": "Описание слишком длинное."})

            task["name"] = name
            task["goal"] = goal
            task["description"] = description
            task["updatedAt"] = now

        # Изменение статуса задания.
        elif action == "set_notebook_status":
            task_id = str(data.get("id"))
            status = data.get("status")

            if status not in ["done", "in_progress", "not_done"]:
                return jsonify({"ok": False, "error": "Неверный статус."})

            task = next(
                (item for item in state["notebookTasks"]
                 if str(item["id"]) == task_id),
                None
            )

            if task is None:
                return jsonify({"ok": False, "error": "Задание не найдено."})

            if status == "done" and task.get("status") != "done":
                bump(state, "notebookDone")

            task["status"] = status
            task["updatedAt"] = now

        # Сохранение Review.
        elif action == "save_notebook_review":
            task_id = str(data.get("id"))
            review = str(data.get("review", "")).strip()

            if len(review) > 5000:
                return jsonify({
                    "ok": False,
                    "error": "Review не должен превышать 5000 символов."
                })

            task = next(
                (item for item in state["notebookTasks"]
                 if str(item["id"]) == task_id),
                None
            )

            if task is None:
                return jsonify({"ok": False, "error": "Задание не найдено."})

            if review and not task.get("review"):
                bump(state, "reviewsSaved")

            task["review"] = review
            task["updatedAt"] = now

        # Удаление задания из блокнота.
        elif action == "delete_notebook_task":
            task_id = str(data.get("id"))

            old_length = len(state["notebookTasks"])

            state["notebookTasks"] = [
                task for task in state["notebookTasks"]
                if str(task["id"]) != task_id
            ]

            if len(state["notebookTasks"]) == old_length:
                return jsonify({"ok": False, "error": "Задание не найдено."})

        # ==========================================
        # СТАРАЯ ИГРОВАЯ СИСТЕМА ЗАДАНИЙ
        # ==========================================

        # Создание игрового задания.
        elif action == "start_task":
            name = str(data.get("name", "")).strip()
            difficulty = data.get("difficulty")
            duration = data.get("duration")

            if not name or len(name) > 100:
                return jsonify({"ok": False, "error": "Введи название задания (до 100 символов)."})

            if difficulty not in ["easy", "hard"]:
                return jsonify({"ok": False, "error": "Неверная сложность задания."})

            allowed = [10, 15] if difficulty == "easy" else [30, 35, 40, 45, 50]

            if duration not in allowed:
                return jsonify({"ok": False, "error": "Неверная длительность задания."})

            task = {
                "id": str(int(time.time() * 1000)) + str(random.randint(100, 999)),
                "name": name,
                "difficulty": difficulty,
                "duration": duration,
                "startAt": now,
                "endAt": now + duration * 60000
            }

            state["tasks"].append(task)
            save_state(state)

            return jsonify({"ok": True, "state": state})

        # Отмена игрового задания.
        elif action == "cancel_task":
            task_id = str(data.get("id"))
            state["tasks"] = [
                task for task in state["tasks"]
                if str(task["id"]) != task_id
            ]

        # Завершение игрового задания и выдача награды.
        elif action == "complete_task":
            task_id = str(data.get("id"))
            task = next(
                (task for task in state["tasks"] if str(task["id"]) == task_id),
                None
            )

            if task is None:
                return jsonify({"ok": False, "error": "Задание не найдено."})

            if now >= task["endAt"]:
                state["tasks"].remove(task)
                save_state(state)
                return jsonify({"ok": False, "error": "Время задания истекло. Награда не начислена."})

            base_coins = random.randint(45, 200) if task["difficulty"] == "hard" else random.randint(1, 140)
            base_exp = random.randint(1, 500)

            coin_bonus = bonus_percent(state, "coins")
            exp_bonus = bonus_percent(state, "exp")

            coins_before_limit = int(base_coins * (1 + coin_bonus / 100))
            exp = int(base_exp * (1 + exp_bonus / 100))

            double_entry = next(
                (item for item in state["inventory"] if item["itemId"] == "double"),
                None
            )

            double_used = False

            if double_entry:
                coins_before_limit *= 2
                exp *= 2
                state["inventory"].remove(double_entry)
                double_used = True

            coins = add_coins(state, coins_before_limit)
            levels = add_exp(state, exp)

            state["completed"] += 1
            bump(state, "easyDone" if task["difficulty"] == "easy" else "hardDone")
            state["tasks"].remove(task)

            save_state(state)

            return jsonify({
                "ok": True,
                "state": state,
                "reward": {
                    "coins": coins,
                    "exp": exp,
                    "baseCoins": base_coins,
                    "baseExp": base_exp,
                    "coinBonus": coin_bonus,
                    "expBonus": exp_bonus,
                    "doubleUsed": double_used,
                    "levels": levels,
                    "coinsBeforeLimit": coins_before_limit
                }
            })

        # Покупка предмета.
        elif action == "buy_item":
            item = item_by_id(data.get("id"))

            if item is None:
                return jsonify({"ok": False, "error": "Предмет не найден."})

            if state["coins"] < item["price"]:
                return jsonify({"ok": False, "error": "Недостаточно монет."})

            state["coins"] -= item["price"]
            state["dailyEarned"] = max(0, state["dailyEarned"] - item["price"])
            add_inventory_item(state, item["id"])
            bump(state, "itemsBought")

        # Покупка и открытие новой темы оформления.
        elif action == "buy_theme":
            theme_id = str(data.get("theme", ""))
            theme_catalog = {
                "ocean": {"price": 600, "name": "Океан"},
                "emerald": {"price": 620, "name": "Изумруд"},
                "neon": {"price": 650, "name": "Неоновая ночь"},
                "scroll": {"price": 750, "name": "Древний свиток"},
                "forest": {"price": 800, "name": "Изумрудный лес"},
                "aurora": {"price": 900, "name": "Северное сияние"},
                "midnight": {"price": 950, "name": "Полночь"},
                "lavender": {"price": 700, "name": "Лавандовый сон"}
            }
            theme_item = theme_catalog.get(theme_id)
            if theme_item is None:
                return jsonify({"ok": False, "error": "Тема не найдена."})
            if theme_id in state["ownedThemes"]:
                state["theme"] = theme_id
            else:
                if state["coins"] < theme_item["price"]:
                    return jsonify({"ok": False, "error": "Недостаточно монет."})
                state["coins"] -= theme_item["price"]
                state["dailyEarned"] = max(0, state["dailyEarned"] - theme_item["price"])
                state["ownedThemes"].append(theme_id)
                state["theme"] = theme_id
                bump(state, "themesBought")

        # Использование зелий и усилителей.
        elif action == "use_item":
            uid = str(data.get("uid"))
            entry = find_inventory_item(state, uid)

            if entry is None:
                return jsonify({"ok": False, "error": "Предмет не найден в инвентаре."})

            item = item_by_id(entry["itemId"])

            if item is None:
                return jsonify({"ok": False, "error": "Неизвестный предмет."})

            if item["type"] == "potion":
                kind = item["effect"]
                existing = next(
                    (effect for effect in state["effects"]
                     if effect["kind"] == kind and not effect.get("premium")),
                    None
                )

                if existing:
                    existing["endAt"] = now + 30 * 60000
                    existing["name"] = item["name"]
                else:
                    state["effects"].append({
                        "kind": kind,
                        "name": item["name"],
                        "endAt": now + 30 * 60000
                    })

                state["inventory"].remove(entry)
                bump(state, "potionsUsed")

            elif item["id"] == "double":
                pass

            elif item["id"] == "hourglass":
                if not state["tasks"]:
                    return jsonify({"ok": False, "error": "Сначала начни задание."})

                state["tasks"][0]["endAt"] += 10 * 60000
                state["tasks"][0]["duration"] += 10
                state["inventory"].remove(entry)

            else:
                return jsonify({"ok": False, "error": "Этот предмет нельзя использовать таким способом."})

        # Экипировка артефакта.
        elif action == "equip_item":
            uid = str(data.get("uid"))
            entry = find_inventory_item(state, uid)

            if entry is None:
                return jsonify({"ok": False, "error": "Предмет не найден."})

            item = item_by_id(entry["itemId"])

            if not item or item["type"] != "artifact":
                return jsonify({"ok": False, "error": "Это не артефакт."})

            if uid in state["equipped"]:
                return jsonify({"ok": False, "error": "Артефакт уже экипирован."})

            try:
                slot = state["equipped"].index(None)
            except ValueError:
                return jsonify({"ok": False, "error": "Все три слота заняты."})

            state["equipped"][slot] = uid
            bump(state, "equips")

        # Снятие артефакта.
        elif action == "unequip_item":
            uid = str(data.get("uid"))
            state["equipped"] = [
                value if value != uid else None
                for value in state["equipped"]
            ]

        # Открытие сундука.
        elif action == "open_chest":
            uid = str(data.get("uid"))
            entry = find_inventory_item(state, uid)

            if entry is None:
                return jsonify({"ok": False, "error": "Сундук не найден."})

            chest = item_by_id(entry["itemId"])

            if not chest or chest["type"] != "chest":
                return jsonify({"ok": False, "error": "Это не сундук."})

            state["inventory"].remove(entry)
            bump(state, "chestsOpened")
            rare = chest.get("rarity") == "rare"
            roll = random.randint(1, 100)
            result = {"type": "", "amount": 0, "item": None, "levels": 0}

            if roll <= 35:
                amount = random.randint(120, 300) if rare else random.randint(35, 130)
                received = add_coins(state, amount)
                result = {"type": "coins", "amount": received}

            elif roll <= 65:
                amount = random.randint(100, 350) if rare else random.randint(40, 180)
                levels = add_exp(state, amount)
                result = {"type": "exp", "amount": amount, "levels": levels}

            elif roll <= 88:
                if rare:
                    item_id = random.choice(["wisdom", "luck"])
                else:
                    item_id = random.choice(["wisdom", "double"])

                add_inventory_item(state, item_id)
                result = {"type": "item", "item": item_by_id(item_id)}

            else:
                if rare:
                    item_id = random.choice(["collector", "insight", "focus"])
                else:
                    item_id = random.choice(["collector", "insight"])

                add_inventory_item(state, item_id)
                result = {"type": "artifact", "item": item_by_id(item_id)}

            save_state(state)
            return jsonify({"ok": True, "state": state, "chestResult": result})

        # Выбор звания.
        elif action == "set_title":
            title = data.get("title")

            if title not in state["unlockedTitles"]:
                return jsonify({"ok": False, "error": "Это звание ещё не открыто."})

            state["title"] = "" if state["title"] == title else title

        # Изменение имени.
        elif action == "set_name":
            name = str(data.get("name", "")).strip()

            if not name or len(name) > 30:
                return jsonify({"ok": False, "error": "Имя должно содержать от 1 до 30 символов."})

            if name != state.get("name"):
                bump(state, "renamed")

            state["name"] = name

        # Изменение оформления.
        elif action == "set_appearance":
            theme = data.get("theme")
            font = data.get("font")

            allowed_themes = ["sakura", "ocean", "emerald", "sunset", "neon", "scroll", "forest", "aurora", "midnight", "lavender"]
            if theme in allowed_themes and theme in state.get("ownedThemes", ["sakura"]):
                state["theme"] = theme

            if font in ["modern", "classic", "rounded", "clean", "mono", "system", "dm", "manrope", "lato", "verdana", "tahoma", "palatino", "garamond", "impact", "consolas"]:
                state["font"] = font

            language = data.get("language")
            if language in ["ru", "uz", "en", "it", "pt", "tg"]:
                state["language"] = language

        # Ежедневный подарок: один раз за календарный день (Ташкент).
        elif action == "claim_daily_gift":
            today = today_key()

            if state.get("giftDate") == today:
                return jsonify({"ok": False, "error": "Сегодняшний подарок уже получен."})

            yesterday = (datetime.now(TZ) - timedelta(days=1)).strftime("%Y-%m-%d")

            if state.get("giftDate") == yesterday:
                state["giftStreak"] = state.get("giftStreak", 0) + 1
            else:
                state["giftStreak"] = 1

            stats = state.setdefault("stats", {})
            stats["maxStreak"] = max(stats.get("maxStreak", 0), state["giftStreak"])

            gift_coins = random.randint(20, 30)
            potion_ids = [
                random.choice(["wisdom", "luck"])
                for _ in range(random.randint(1, 2))
            ]

            # Монеты из подарка не занимают дневной лимит.
            state["coins"] += gift_coins

            for potion_id in potion_ids:
                add_inventory_item(state, potion_id)

            state["giftDate"] = today
            state["giftAvailable"] = False
            bump(state, "giftsClaimed")

            save_state(state)

            return jsonify({
                "ok": True,
                "state": state,
                "gift": {
                    "coins": gift_coins,
                    "potions": [item_by_id(pid) for pid in potion_ids],
                    "streak": state["giftStreak"]
                }
            })

        # Ввод кода, полученного после оплаты.
        elif action == "redeem_code":
            code = str(data.get("code", "")).strip().upper().replace(" ", "")
            nowt = time.time()
            FAILED_CODES[:] = [t for t in FAILED_CODES if nowt - t < 60]

            if len(FAILED_CODES) >= 8:
                return jsonify({"ok": False, "error": "Слишком много попыток. Подожди минуту."})

            con = connect_db()
            cur = con.cursor()
            cur.execute(
                "UPDATE codes SET used_at = ? WHERE code = ? AND used_at IS NULL",
                (now, code)
            )
            claimed = cur.rowcount == 1
            gems = 0

            if claimed:
                cur.execute("SELECT gems FROM codes WHERE code = ?", (code,))
                gems = cur.fetchone()[0]

            con.commit()
            con.close()

            if not claimed:
                FAILED_CODES.append(nowt)
                return jsonify({"ok": False, "error": "Код не найден или уже использован."})

            grant_gems(state, gems)
            save_state(state)

            return jsonify({"ok": True, "state": state, "gemsAdded": gems})

        # Покупка за кристаллы.
        elif action == "buy_premium":
            item = next((i for i in PREMIUM_ITEMS if i["id"] == str(data.get("id"))), None)

            if item is None:
                return jsonify({"ok": False, "error": "Товар не найден."})

            if state.get("gems", 0) < item["price"]:
                return jsonify({"ok": False, "error": "Недостаточно кристаллов."})

            state["gems"] -= item["price"]
            granted = {}

            if item["id"] == "coin_bag":
                state["coins"] += 800
                granted = {"coins": 800}

            elif item["id"] == "potion_pack":
                for potion_id in ["wisdom"] * 3 + ["luck"] * 3:
                    add_inventory_item(state, potion_id)
                granted = {"items": ["wisdom", "luck"]}

            elif item["id"] == "scroll_trio":
                for _ in range(3):
                    add_inventory_item(state, "double")
                granted = {"items": ["double"]}

            elif item["id"] == "gem_chest":
                artifact_id = random.choice(["collector", "insight", "focus"])
                add_inventory_item(state, artifact_id)
                state["coins"] += 300
                granted = {"coins": 300, "items": [artifact_id]}

            elif item["id"] == "blessing":
                end_at = now + 24 * 60 * 60000
                state["effects"] = [e for e in state["effects"] if not e.get("premium")]
                state["effects"].append({"kind": "exp", "name": "Лунное благословение · EXP", "endAt": end_at, "premium": True})
                state["effects"].append({"kind": "coins", "name": "Лунное благословение · монеты", "endAt": end_at, "premium": True})
                granted = {"hours": 24}

            save_state(state)
            return jsonify({"ok": True, "state": state, "granted": granted})

        # Покупка ауры аватара.
        elif action == "buy_aura":
            aura = next((a for a in AURAS if a["id"] == str(data.get("id"))), None)

            if aura is None:
                return jsonify({"ok": False, "error": "Аура не найдена."})

            if aura["id"] in state["ownedAuras"]:
                return jsonify({"ok": False, "error": "Эта аура уже куплена."})

            if state.get("gems", 0) < aura["price"]:
                return jsonify({"ok": False, "error": "Недостаточно кристаллов."})

            state["gems"] -= aura["price"]
            state["ownedAuras"].append(aura["id"])
            state["aura"] = aura["id"]

        # Выбор ауры ("" — снять).
        elif action == "set_aura":
            aura_id = str(data.get("id", ""))

            if aura_id != "" and aura_id not in state["ownedAuras"]:
                return jsonify({"ok": False, "error": "Эта аура не куплена."})

            state["aura"] = aura_id

        # Игрок увидел уведомления о достижениях.
        elif action == "ack_achievements":
            for record in state.get("achievements", {}).values():
                record["seen"] = True

        else:
            return jsonify({"ok": False, "error": "Неизвестное действие."})

        save_state(state)

        return jsonify({"ok": True, "state": state})

    except Exception as error:
        print("Ошибка API:", error)
        return jsonify({"ok": False, "error": "Произошла ошибка сервера."}), 500


@app.route("/api/payment/webhook", methods=["POST"])
def payment_webhook():
    """Автозачисление от платёжной системы.
    Заголовок X-Webhook-Secret должен совпасть с WEBHOOK_SECRET.
    Тело: {"pack": "gems_m"} или {"gems": 330}."""
    given = request.headers.get("X-Webhook-Secret", "")

    if not WEBHOOK_SECRET or not hmac.compare_digest(given, WEBHOOK_SECRET):
        return jsonify({"ok": False, "error": "forbidden"}), 403

    body = request.get_json(silent=True) or {}
    pack = next((p for p in GEM_PACKS if p["id"] == body.get("pack")), None)

    if pack:
        gems = pack["gems"] + pack["bonus"]
    else:
        try:
            gems = int(body.get("gems", 0))
        except (TypeError, ValueError):
            gems = 0

    if gems <= 0 or gems > 100000:
        return jsonify({"ok": False, "error": "bad amount"}), 400

    with STATE_LOCK:
        state = get_state()
        grant_gems(state, gems)
        save_state(state)

    return jsonify({"ok": True, "gems": gems})


init_db()

if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=int(os.environ.get("PORT", 5000)),
        debug=os.environ.get("FLASK_DEBUG") == "1"
    )
