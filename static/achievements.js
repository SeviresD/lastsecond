// LastSecond — ежедневные подарки и достижения.
// Работает поверх script.js (использует его state, api, toast, renderAll).

let ACH_CATALOG = [];
let achFilter = "all";
let achShown = new Set();
let giftAutoShown = false;
let giftBusy = false;

const ACH_BASE_REWARD = {
    easy:   { coins: 20,  exp: 40,  potions: "" },
    medium: { coins: 50,  exp: 100, potions: "" },
    hard:   { coins: 120, exp: 250, potions: "1–2" }
};

const ACH_TEXT = {
    ru: {
        eyebrow: "ТВОЙ ПУТЬ", heading: "Достижения",
        title: "Достижения", opened: "Открыто", of: "из",
        all: "Все", easy: "Лёгкие", medium: "Средние", hard: "Сложные", done: "Получены",
        diffEasy: "Лёгкое", diffMedium: "Среднее", diffHard: "Сложное",
        progress: "Прогресс", gotAt: "Получено", reward: "Награда",
        popup: "Достижение получено!", empty: "В этой категории пока ничего нет.",
        intro: "Выполняй задания, копи монеты и открывай награды — за каждое достижение выдаётся бонус.",
        giftEyebrow: "ЕЖЕДНЕВНЫЙ ПОДАРОК", giftTitle: "Тебя ждёт подарок!",
        giftSub: "Заходи каждый день: серия дней приносит достижения.",
        giftOpen: "Открыть подарок", giftTake: "Отлично!", giftOpened: "Подарок получен!",
        giftBack: "Возвращайся завтра за новым подарком.",
        streak: "Серия", days: "дн.", coins: "монет", giftBtn: "Ежедневный подарок"
    },
    en: {
        eyebrow: "YOUR PATH", heading: "Achievements",
        title: "Achievements", opened: "Unlocked", of: "of",
        all: "All", easy: "Easy", medium: "Medium", hard: "Hard", done: "Unlocked",
        diffEasy: "Easy", diffMedium: "Medium", diffHard: "Hard",
        progress: "Progress", gotAt: "Unlocked", reward: "Reward",
        popup: "Achievement unlocked!", empty: "Nothing in this category yet.",
        intro: "Complete tasks, save coins and open rewards — every achievement gives a bonus.",
        giftEyebrow: "DAILY GIFT", giftTitle: "A gift is waiting for you!",
        giftSub: "Come back every day: a streak of days unlocks achievements.",
        giftOpen: "Open gift", giftTake: "Awesome!", giftOpened: "Gift received!",
        giftBack: "Come back tomorrow for a new gift.",
        streak: "Streak", days: "d.", coins: "coins", giftBtn: "Daily gift"
    }
};

Object.assign(ACH_TEXT, ACH_TEXT_EXTRA);

function achLang() {
    return state && ACH_TEXT[state.language] ? state.language : "ru";
}

function at(key) {
    const pack = ACH_TEXT[achLang()];
    return pack[key] || ACH_TEXT.en[key] || ACH_TEXT.ru[key] || key;
}

function achText(ach) {
    const lang = achLang();

    if (lang === "ru") return { name: ach.name, desc: ach.desc };
    if (lang === "en" && ach.en) return ach.en;

    const index = ACH_CATALOG.findIndex(item => item.id === ach.id);
    const pair = ACH_I18N[lang] && ACH_I18N[lang][index];

    if (pair) return { name: pair[0], desc: pair[1] };

    return ach.en || { name: ach.name, desc: ach.desc };
}


function diffLabel(diff) {
    return at(diff === "easy" ? "diffEasy" : diff === "medium" ? "diffMedium" : "diffHard");
}

function potionIcons(ids) {
    return (ids || []).map(id => {
        const item = (typeof itemById === "function") ? itemById(id) : null;
        return item ? item.icon : "🧪";
    }).join("");
}


// -----------------------------
// Вкладка достижений
// -----------------------------

function renderAchievements() {
    const grid = document.getElementById("achGrid");

    if (!grid || !state || !ACH_CATALOG.length) return;

    const records = state.achievements || {};
    const stats = state.achStats || {};
    const total = ACH_CATALOG.length;
    const unlockedCount = ACH_CATALOG.filter(a => records[a.id]).length;

    const counter = document.getElementById("achCount");
    if (counter) counter.textContent = unlockedCount;

    document.getElementById("achSummaryNumber").textContent = unlockedCount;
    document.getElementById("achSummaryTotal").textContent =
        achLang() === "uz" ? total + " " + at("of") : at("of") + " " + total;

    document.getElementById("achSummaryLabel").textContent = at("opened");
    document.getElementById("achIntro").textContent = at("intro");
    document.getElementById("achTitle").textContent = at("heading");
    document.getElementById("achEyebrow").textContent = at("eyebrow");

    const percent = Math.round(unlockedCount / total * 100);
    document.getElementById("achRing").style.setProperty("--p", percent);
    document.getElementById("achRingText").textContent = percent + "%";

    // Счётчики по сложностям.
    ["easy", "medium", "hard"].forEach(diff => {
        const all = ACH_CATALOG.filter(a => a.diff === diff);
        const got = all.filter(a => records[a.id]).length;
        const node = document.getElementById("achDiff-" + diff);
        if (node) {
            node.querySelector("b").textContent = got + " / " + all.length;
            node.querySelector("span").textContent = diffLabel(diff);
        }
    });

    document.querySelectorAll("[data-ach-filter]").forEach(button => {
        const key = button.dataset.achFilter;
        button.classList.toggle("active", key === achFilter);
        button.textContent = at(key);
    });

    const visible = ACH_CATALOG.filter(a => {
        if (achFilter === "all") return true;
        if (achFilter === "done") return !!records[a.id];
        return a.diff === achFilter;
    });

    // Сначала полученные не выносим наверх: порядок каталога = путь прогресса.
    grid.innerHTML = visible.length ? visible.map((ach, index) => {
        const record = records[ach.id];
        const text = achText(ach);
        const base = ACH_BASE_REWARD[ach.diff];
        const reward = record ? record.reward : base;
        const value = Math.min(ach.goal, stats[ach.stat] || 0);
        const pct = Math.round(value / ach.goal * 100);

        const potions = record
            ? potionIcons(record.reward.potions)
            : (base.potions ? "🧪 " + base.potions : "");

        const when = record ? new Date(record.at) : null;
        const date = record
            ? String(when.getDate()).padStart(2, "0") + "." +
              String(when.getMonth() + 1).padStart(2, "0")
            : "";

        return `
            <article class="ach-card diff-${ach.diff} ${record ? "unlocked" : "locked"}"
                     style="--i:${index}">
                <div class="ach-icon">${record ? ach.icon : "🔒"}</div>

                <div class="ach-body">
                    <div class="ach-head">
                        <h3>${escapeHTML(text.name)}</h3>
                        <span class="ach-diff">${diffLabel(ach.diff)}</span>
                    </div>

                    <p>${escapeHTML(text.desc)}</p>

                    ${record
                        ? `<div class="ach-done">✓ ${at("gotAt")} · ${date}</div>`
                        : `<div class="ach-progress">
                               <div class="ach-bar"><i style="width:${pct}%"></i></div>
                               <small>${value} / ${ach.goal}</small>
                           </div>`}

                    <div class="ach-rewards">
                        <span class="chip coin">◈ ${reward.coins}</span>
                        <span class="chip exp">✧ ${reward.exp}</span>
                        ${potions ? `<span class="chip potion">${potions}</span>` : ""}
                    </div>
                </div>
            </article>
        `;
    }).join("") : `<div class="muted-card">${at("empty")}</div>`;
}


// -----------------------------
// Всплывающие уведомления («как в Minecraft»)
// -----------------------------

function processAchievements() {
    if (!state || !ACH_CATALOG.length) return;

    const records = state.achievements || {};

    const fresh = ACH_CATALOG.filter(ach =>
        records[ach.id] && !records[ach.id].seen && !achShown.has(ach.id)
    );

    if (!fresh.length) return;

    fresh.forEach(ach => achShown.add(ach.id));

    // Пока открыто окно подарка, уведомления ждут его закрытия.
    const showAll = () => {
        const modal = document.getElementById("giftModal");

        if (modal && !modal.classList.contains("hidden")) {
            setTimeout(showAll, 500);
            return;
        }

        fresh.forEach((ach, index) => {
            setTimeout(() => showAchievementPopup(ach, records[ach.id]), 400 + index * 1300);
        });
    };

    setTimeout(showAll, 600);

    // Сообщаем серверу, что игрок их увидел.
    api("ack_achievements").catch(() => {});
}


function showAchievementPopup(ach, record) {
    let stack = document.getElementById("achPopups");

    if (!stack) return;

    const text = achText(ach);
    const reward = record.reward || ACH_BASE_REWARD[ach.diff];
    const potions = potionIcons(reward.potions);

    const box = document.createElement("div");
    box.className = "ach-popup diff-" + ach.diff;

    box.innerHTML = `
        <div class="ach-popup-icon">${ach.icon}</div>
        <div class="ach-popup-text">
            <small>${at("popup")}</small>
            <strong>${escapeHTML(text.name)}</strong>
            <span>◈ ${reward.coins} · ✧ ${reward.exp}${potions ? " · " + potions : ""}</span>
        </div>
        <i class="ach-popup-shine"></i>
    `;

    stack.appendChild(box);

    // Искры вокруг значка.
    const icon = box.querySelector(".ach-popup-icon");
    for (let i = 0; i < 10; i++) {
        const spark = document.createElement("b");
        spark.className = "spark";
        const angle = (Math.PI * 2 * i) / 10;
        spark.style.setProperty("--dx", Math.cos(angle) * 42 + "px");
        spark.style.setProperty("--dy", Math.sin(angle) * 42 + "px");
        icon.appendChild(spark);
    }

    setTimeout(() => box.classList.add("leaving"), 5200);
    setTimeout(() => box.remove(), 5800);
}


// -----------------------------
// Ежедневный подарок
// -----------------------------

function renderGiftButton() {
    const button = document.getElementById("giftBtn");

    if (!button || !state) return;

    button.classList.toggle("hidden", !state.giftAvailable);
    button.title = at("giftBtn");
}


function openGiftModal() {
    if (!state || !state.giftAvailable) return;

    const modal = document.getElementById("giftModal");

    document.getElementById("giftEyebrow").textContent = at("giftEyebrow");
    document.getElementById("giftTitle").textContent = at("giftTitle");
    document.getElementById("giftSub").textContent = at("giftSub");

    const open = document.getElementById("giftOpen");
    open.textContent = at("giftOpen");
    open.dataset.mode = "open";
    open.disabled = false;

    document.getElementById("giftBox").className = "gift-box";
    document.getElementById("giftRewards").classList.add("hidden");
    document.getElementById("giftRewards").innerHTML = "";
    document.getElementById("giftBurst").innerHTML = "";
    document.querySelector(".gift-stage").classList.remove("opened");

    modal.classList.remove("hidden");
}


function closeGiftModal() {
    document.getElementById("giftModal").classList.add("hidden");
}


async function claimGift() {
    if (giftBusy) return;

    giftBusy = true;

    const box = document.getElementById("giftBox");
    const button = document.getElementById("giftOpen");

    button.disabled = true;
    box.classList.add("shaking");

    let result = null;

    try {
        // Небольшая пауза, чтобы коробка успела потрястись.
        const [response] = await Promise.all([
            api("claim_daily_gift"),
            new Promise(resolve => setTimeout(resolve, 900))
        ]);

        result = response;

    } catch (error) {
        toast(error.message, "error");
        box.classList.remove("shaking");
        button.disabled = false;
        giftBusy = false;
        return;
    }

    box.classList.remove("shaking");
    box.classList.add("popped");

    const burst = document.getElementById("giftBurst");
    const colors = ["#ffd36b", "#ff8fd0", "#8fe3ff", "#b9ff8f", "#ffffff"];

    for (let i = 0; i < 28; i++) {
        const piece = document.createElement("i");
        const angle = Math.random() * Math.PI * 2;
        const distance = 80 + Math.random() * 120;
        piece.style.setProperty("--dx", Math.cos(angle) * distance + "px");
        piece.style.setProperty("--dy", Math.sin(angle) * distance - 40 + "px");
        piece.style.setProperty("--rot", Math.random() * 720 - 360 + "deg");
        piece.style.background = colors[i % colors.length];
        piece.style.animationDelay = Math.random() * 120 + "ms";
        burst.appendChild(piece);
    }

    document.querySelector(".gift-stage").classList.add("opened");

    const gift = result.gift;

    const rewards = document.getElementById("giftRewards");

    rewards.innerHTML = `
        <div class="gift-reward" style="--d:0"><span>◈</span><strong>+${gift.coins}</strong><small>${at("coins")}</small></div>
        ${gift.potions.map((potion, index) => `
            <div class="gift-reward" style="--d:${index + 1}">
                <span>${potion.icon}</span>
                <strong>1×</strong>
                <small>${escapeHTML(potion.name)}</small>
            </div>
        `).join("")}
        <div class="gift-streak" style="--d:${gift.potions.length + 1}">
            🔥 ${at("streak")}: ${gift.streak} ${at("days")}
        </div>
    `;

    rewards.classList.remove("hidden");

    document.getElementById("giftTitle").textContent = at("giftOpened");
    document.getElementById("giftSub").textContent = at("giftBack");

    button.textContent = at("giftTake");
    button.dataset.mode = "close";
    button.disabled = false;

    giftBusy = false;

    renderAll();
}


// -----------------------------
// Подключение к приложению
// -----------------------------

function onAchievementsData() {
    renderAchievements();
    renderGiftButton();
    processAchievements();
}

function onTabShown(tab) {
    if (tab !== "achievements") return;

    const grid = document.getElementById("achGrid");
    grid.classList.remove("play");
    void grid.offsetWidth;
    grid.classList.add("play");

    setTimeout(() => grid.classList.remove("play"), 2200);
}

function maybeShowDailyGift() {
    if (giftAutoShown || !state || !state.giftAvailable) return;

    giftAutoShown = true;

    setTimeout(openGiftModal, 700);
}

document.getElementById("giftOpen").addEventListener("click", () => {
    const button = document.getElementById("giftOpen");

    if (button.dataset.mode === "close") {
        closeGiftModal();
    } else {
        claimGift();
    }
});

document.getElementById("closeGift").addEventListener("click", closeGiftModal);
document.getElementById("giftBtn").addEventListener("click", openGiftModal);

document.getElementById("achFilters").addEventListener("click", event => {
    const button = event.target.closest("[data-ach-filter]");

    if (!button) return;

    achFilter = button.dataset.achFilter;
    renderAchievements();
    onTabShown("achievements");
});
