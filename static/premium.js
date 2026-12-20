// LastSecond — «Лунная лавка»: премиум-валюта «Лунные кристаллы» (покупается за реальные деньги).
// Пакеты → оплата по ссылке → код → кристаллы. Кристаллы тратятся на ауры, наборы и усиления.

const PM_LANGS = ["ru", "en", "uz", "it", "pt", "tg"];

// Формат строк: [ru, en, uz, it, pt, tg]
const PM_UI = {
    nav: ["Лунная лавка", "Moon Shop", "Oy do‘koni", "Bottega lunare", "Loja da Lua", "Дукони моҳ"],
    eyebrow: ["ПРЕМИУМ", "PREMIUM", "PREMIUM", "PREMIUM", "PREMIUM", "ПРЕМИУМ"],
    heroTitle: ["Лунные кристаллы", "Moon Crystals", "Oy kristallari", "Cristalli lunari", "Cristais lunares", "Булӯрҳои моҳ"],
    heroText: [
        "Редкая валюта для особых наград, аур и усилений. Каждая покупка помогает развивать LastSecond.",
        "A rare currency for special rewards, auras and boosts. Every purchase helps LastSecond grow.",
        "Maxsus mukofotlar, aura va kuchaytirgichlar uchun noyob valyuta. Har bir xarid LastSecond rivojiga yordam beradi.",
        "Una valuta rara per ricompense speciali, aure e potenziamenti. Ogni acquisto aiuta LastSecond a crescere.",
        "Uma moeda rara para recompensas especiais, auras e bônus. Cada compra ajuda o LastSecond a crescer.",
        "Асъори нодир барои мукофотҳои махсус, аура ва тақвиятдиҳандаҳо. Ҳар харид ба рушди LastSecond кӯмак мекунад."
    ],
    balance: ["кристаллов", "crystals", "kristall", "cristalli", "cristais", "булӯр"],
    supporter: ["Статус «Поддержавший» открыт ✦", "Supporter status unlocked ✦", "«Qo‘llab-quvvatlovchi» maqomi ochildi ✦", "Stato «Sostenitore» sbloccato ✦", "Status «Apoiador» desbloqueado ✦", "Мақоми «Дастгиркунанда» кушода шуд ✦"],
    packsTitle: ["Пополнить кристаллы", "Get crystals", "Kristallarni to‘ldirish", "Ottieni cristalli", "Obter cristais", "Харидани булӯр"],
    packsHint: ["Оплати пакет и получи код", "Pay for a pack and get a code", "Paketni to‘la va kod ol", "Paga un pacchetto e ricevi un codice", "Pague um pacote e receba um código", "Баста пардоз ва код гир"],
    bonus: ["+{n} бонус", "+{n} bonus", "+{n} bonus", "+{n} bonus", "+{n} bónus", "+{n} бонус"],
    popular: ["ХИТ", "POPULAR", "OMMABOP", "POPOLARE", "POPULAR", "МАШҲУР"],
    best: ["ВЫГОДНО", "BEST VALUE", "FOYDALI", "MIGLIOR VALORE", "MELHOR VALOR", "ФОИДАНОК"],
    buy: ["Купить", "Buy", "Sotib olish", "Acquista", "Comprar", "Харидан"],
    redeemTitle: ["Есть код после оплаты?", "Got a code after paying?", "To‘lovdan keyin kod bormi?", "Hai un codice dopo il pagamento?", "Tem um código após o pagamento?", "Пас аз пардохт код дорӣ?"],
    redeemHint: ["Введи код, который ты получил после оплаты.", "Enter the code you received after payment.", "To‘lovdan so‘ng olgan kodingni kirit.", "Inserisci il codice ricevuto dopo il pagamento.", "Insira o código recebido após o pagamento.", "Коди пас аз пардохт гирифтаатро ворид намо."],
    redeemBtn: ["Активировать", "Redeem", "Faollashtirish", "Attiva", "Resgatar", "Фаъол кардан"],
    codeEmpty: ["Введи код.", "Enter a code.", "Kodni kiriting.", "Inserisci un codice.", "Insira um código.", "Рамзро ворид кунед."],
    afterPay: ["Оплати пакет по открытой ссылке — после оплаты введи полученный код ниже.", "Pay on the page that just opened, then enter your code below.", "Ochilgan sahifada to‘la, so‘ng olgan kodingni quyida kirit.", "Paga nella pagina aperta, poi inserisci qui sotto il codice.", "Pague na página aberta e insira o código abaixo.", "Дар саҳифаи кушодашуда пардохт кун, баъд рамзро поён ворид намо."],
    noLink: ["Способ оплаты скоро появится.", "Payment method coming soon.", "To‘lov usuli tez orada paydo bo‘ladi.", "Metodo di pagamento in arrivo.", "Método de pagamento em breve.", "Тарзи пардохт ба зудӣ пайдо мешавад."],
    itemsTitle: ["Лавка кристаллов", "Crystal Market", "Kristall bozori", "Mercato dei cristalli", "Mercado de cristais", "Бозори булӯр"],
    itemsHint: ["Наборы и усиления за кристаллы", "Bundles and boosts for crystals", "Kristallga to‘plamlar va kuchaytirgichlar", "Pacchetti e potenziamenti per cristalli", "Pacotes e bônus por cristais", "Маҷмӯаҳо ва тақвиятҳо барои булӯр"],
    aurasTitle: ["Ауры аватара", "Avatar auras", "Avatar aurasi", "Aure dell’avatar", "Auras do avatar", "Аураҳои аватар"],
    aurasHint: ["Живое свечение вокруг аватара навсегда", "A living glow around your avatar, forever", "Avataring atrofida doimiy yorug‘lik", "Un bagliore vivo attorno all’avatar, per sempre", "Um brilho vivo ao redor do avatar, para sempre", "Дурахши зинда дар гирди аватар, абадӣ"],
    equip: ["Надеть", "Equip", "Kiyish", "Indossa", "Equipar", "Пӯшидан"],
    unequip: ["Снять", "Remove", "Yechish", "Rimuovi", "Remover", "Кашидан"],
    active: ["Надета ✓", "Equipped ✓", "Kiyilgan ✓", "Indossata ✓", "Equipada ✓", "Пӯшида ✓"],
    got: ["Получено", "Received", "Olindi", "Ricevuto", "Recebido", "Гирифта шуд"],
    purchased: ["Покупка готова!", "Purchase complete!", "Xarid tayyor!", "Acquisto completato!", "Compra concluída!", "Харид анҷом ёфт!"],
    thanks: ["Спасибо за поддержку!", "Thank you for your support!", "Qo‘llab-quvvatlaganing uchun rahmat!", "Grazie per il supporto!", "Obrigado pelo apoio!", "Барои дастгирӣ ташаккур!"],
    auraOn: ["Аура надета!", "Aura equipped!", "Aura kiyildi!", "Aura indossata!", "Aura equipada!", "Аура пӯшида шуд!"],
    needGems: ["Не хватает кристаллов", "Not enough crystals", "Kristall yetarli emas", "Cristalli insufficienti", "Cristais insuficientes", "Булӯр намерасад"]
};

const PM_ITEMS = {
    coin_bag: [["Мешок монет", "Coin Pouch", "Tangalar xaltasi", "Sacca di monete", "Bolsa de moedas", "Халтаи танга"], ["+800 монет сразу, вне дневного лимита.", "+800 coins instantly, outside the daily limit.", "Darhol +800 tanga, kunlik limitdan tashqari.", "+800 monete subito, fuori dal limite giornaliero.", "+800 moedas na hora, fora do limite diário.", "+800 танга дарҳол, берун аз маҳдудияти рӯзона."]],
    potion_pack: [["Набор алхимика", "Alchemist Kit", "Alkimyogar to‘plami", "Kit dell’alchimista", "Kit do alquimista", "Маҷмӯи алкимиёгар"], ["3 зелья мудрости и 3 эликсира удачи.", "3 Wisdom potions and 3 Luck elixirs.", "3 ta donolik iksiri va 3 ta omad eliksiri.", "3 pozioni della saggezza e 3 elisir della fortuna.", "3 poções de sabedoria e 3 elixires da sorte.", "3 шарбати хирад ва 3 эликсири бахт."]],
    scroll_trio: [["Тройное удвоение", "Triple Double", "Uchlik ikkilantirish", "Triplo raddoppio", "Dobro triplo", "Дучандкунии сеякаса"], ["3 свитка удвоения награды за задания.", "3 scrolls that double a task reward.", "Vazifa mukofotini ikki baravar qiluvchi 3 ta o‘ram.", "3 pergamene che raddoppiano la ricompensa.", "3 pergaminhos que dobram a recompensa.", "3 парчамеҳ барои дучанд кардани мукофот."]],
    gem_chest: [["Кристальный сундук", "Crystal Chest", "Kristall sandiq", "Forziere di cristallo", "Baú de cristal", "Сандуқи булӯрин"], ["Гарантированный артефакт + 300 монет.", "A guaranteed artifact + 300 coins.", "Kafolatlangan artefakt + 300 tanga.", "Un artefatto garantito + 300 monete.", "Um artefato garantido + 300 moedas.", "Артефакти кафолатӣ + 300 танга."]],
    blessing: [["Лунное благословение", "Lunar Blessing", "Oy duosi", "Benedizione lunare", "Bênção lunar", "Баракати моҳ"], ["+50% к монетам и EXP на 24 часа.", "+50% coins and EXP for 24 hours.", "24 soat davomida +50% tanga va EXP.", "+50% monete ed EXP per 24 ore.", "+50% de moedas e EXP por 24 horas.", "24 соат +50% танга ва EXP."]]
};

const PM_AURAS = {
    gold: [["Золотое сияние", "Golden Glow", "Oltin nur", "Splendore dorato", "Brilho dourado", "Дурахши тиллоӣ"], ["Тёплое золото, медленно вращается.", "Warm gold, slowly swirling.", "Iliq oltin, sekin aylanadi.", "Oro caldo che ruota lento.", "Ouro quente girando devagar.", "Тиллои гарм, оҳиста мегардад."]],
    sakura: [["Лепестки сакуры", "Sakura Petals", "Sakura gulbarglari", "Petali di sakura", "Pétalas de sakura", "Баргҳои сакура"], ["Нежно-розовый ореол.", "A soft pink halo.", "Mayin pushti nur.", "Un tenue alone rosa.", "Um halo rosa suave.", "Ҳолаи гулобии нарм."]],
    neon: [["Неоновый пульс", "Neon Pulse", "Neon urishi", "Impulso neon", "Pulso neon", "Набзи неонӣ"], ["Яркий циан и пурпур с пульсацией.", "Bright cyan and magenta, pulsing.", "Yorqin siyon va binafsha, tepib turadi.", "Ciano e magenta brillanti, pulsanti.", "Ciano e magenta brilhantes, pulsando.", "Фирӯзагӣ ва бунафши дурахшон бо набз."]],
    galaxy: [["Галактика", "Galaxy", "Galaktika", "Galassia", "Galáxia", "Галактика"], ["Космический вихрь с мерцанием.", "A cosmic swirl that shimmers.", "Yaltirovchi kosmik girdob.", "Un vortice cosmico scintillante.", "Um redemoinho cósmico cintilante.", "Гирдоби кайҳонии дурахшон."]]
};

function pmLangIndex() {
    const lang = (typeof state !== "undefined" && state && state.language) || "ru";
    const index = PM_LANGS.indexOf(lang);
    return index < 0 ? 0 : index;
}

function pmT(key, vars) {
    let text = PM_UI[key][pmLangIndex()];
    if (vars) text = text.replace(/\{(\w+)\}/g, (_, name) => vars[name]);
    return text;
}

function premiumTitle() {
    return pmT("nav");
}

function pmFormatPrice(price) {
    const currency = (window.PREMIUM_CFG && window.PREMIUM_CFG.currency) || "";
    return price.toLocaleString("ru-RU").replace(/\u00a0/g, " ") + " " + currency;
}

// ---------- анимации ----------

let pmShownGems = null;

function pmCountUp(element, from, to) {
    if (!element) return;
    if (from === to || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        element.textContent = to;
        return;
    }
    const start = performance.now();
    const duration = 900;
    function tick(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = Math.round(from + (to - from) * eased);
        if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
}

function pmCelebrate(title, subtitle, icon) {
    const burst = document.createElement("div");
    burst.className = "pm-burst";

    const symbols = ["💎", "✦", "✧", "🌙", "✨"];
    for (let i = 0; i < 44; i++) {
        const particle = document.createElement("span");
        const angle = Math.random() * Math.PI * 2;
        const distance = 140 + Math.random() * 360;
        particle.className = "pm-particle";
        particle.textContent = symbols[i % symbols.length];
        particle.style.setProperty("--dx", Math.cos(angle) * distance + "px");
        particle.style.setProperty("--dy", Math.sin(angle) * distance + "px");
        particle.style.setProperty("--rot", (Math.random() * 540 - 270) + "deg");
        particle.style.animationDelay = Math.random() * 0.25 + "s";
        particle.style.fontSize = 12 + Math.random() * 20 + "px";
        burst.appendChild(particle);
    }

    const card = document.createElement("div");
    card.className = "pm-burst-card";
    card.innerHTML = `<div class="big">${icon || "💎"}</div><h2>${escapeHTML(title)}</h2><p>${escapeHTML(subtitle || "")}</p>`;
    burst.appendChild(card);

    document.body.appendChild(burst);
    setTimeout(() => burst.remove(), 2700);
}

// ---------- ауры на аватарах ----------

function pmApplyAura() {
    ["sidebarAvatar", "profileAvatar"].forEach(id => {
        const element = document.getElementById(id);
        if (!element) return;
        element.classList.remove("aura-ring", "aura-gold", "aura-sakura", "aura-neon", "aura-galaxy");
        if (state.aura) element.classList.add("aura-ring", "aura-" + state.aura);
    });
}

function pmApplyChrome() {
    const gems = state.gems || 0;

    const header = document.getElementById("headerGems");
    if (header) {
        if (pmShownGems !== null && gems !== pmShownGems) {
            pmCountUp(header, pmShownGems, gems);
            const pill = document.getElementById("gemPill");
            if (pill) {
                pill.classList.remove("bump");
                void pill.offsetWidth;
                pill.classList.add("bump");
            }
        } else {
            header.textContent = gems;
        }
    }

    const label = document.getElementById("navPremiumLabel");
    if (label) label.textContent = pmT("nav");

    let badge = document.getElementById("supporterBadge");
    const nameBox = document.getElementById("sidebarName");
    if (nameBox && !badge) {
        badge = document.createElement("span");
        badge.id = "supporterBadge";
        badge.className = "supporter-badge";
        badge.textContent = "✦ SUPPORTER";
        nameBox.after(badge);
    }
    if (badge) badge.classList.toggle("hidden", !state.supporter);

    pmApplyAura();
}

// ---------- отрисовка вкладки ----------

function pmStars() {
    let html = "";
    for (let i = 0; i < 18; i++) {
        html += `<i style="left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-delay:${(Math.random() * 3.6).toFixed(2)}s"></i>`;
    }
    return html;
}

let pmStarsHtml = "";
let pmEntrance = true;   // анимация появления карточек — только при открытии вкладки

function pmOnTabShown() {
    pmEntrance = true;
    renderPremium();
}


function renderPremium() {
    const root = document.getElementById("premiumRoot");
    const cfg = window.PREMIUM_CFG;
    if (!root || !cfg || typeof state === "undefined" || !state) return;

    const li = pmLangIndex();
    const gems = state.gems || 0;
    pmApplyChrome();

    // Вкладка перерисовывается только когда открыта (или при смене данных) — экономим ресурсы.
    if (currentTab !== "premium" && root.dataset.ready === "1") {
        pmShownGems = gems;
        return;
    }

    if (!pmStarsHtml) pmStarsHtml = pmStars();
    const previousGems = pmShownGems === null ? gems : pmShownGems;
    const owned = state.ownedAuras || [];
    const hasLink = cfg.packs.some(pack => pack.link);

    root.classList.toggle("pm-enter", pmEntrance);
    pmEntrance = false;

    root.innerHTML = `
        <div class="pm-hero">
            <div class="pm-stars">${pmStarsHtml}</div>
            <div class="pm-copy">
                <span class="tag">${escapeHTML(pmT("eyebrow"))}</span>
                <h2>${escapeHTML(pmT("heroTitle"))}</h2>
                <p>${escapeHTML(pmT("heroText"))}</p>
                <div class="pm-balance"><strong id="pmBalance">${previousGems}</strong><span>${escapeHTML(pmT("balance"))}</span></div>
                ${state.supporter ? `<div class="pm-supporter">${escapeHTML(pmT("supporter"))}</div>` : ""}
            </div>
            <div class="pm-crystal-wrap">
                <div class="pm-halo"></div>
                <div class="pm-orbit"><b>✦</b></div>
                <div class="pm-orbit o2"><b>✧</b></div>
                <div class="pm-crystal">
                    <div class="body"><span class="f f1"></span><span class="f f2"></span><span class="f f3"></span><span class="f f4"></span><span class="shine"></span></div>
                </div>
            </div>
        </div>

        <div class="pm-section">
            <div class="pm-head"><h3>${escapeHTML(pmT("packsTitle"))}</h3><small>${escapeHTML(pmT("packsHint"))}</small></div>
            <div class="pm-packs">
                ${cfg.packs.map((pack, index) => `
                    <article class="pm-pack ${pack.tag ? "hot" : ""}">
                        ${pack.tag ? `<span class="pm-ribbon">${escapeHTML(pmT(pack.tag))}</span>` : ""}
                        <span class="pm-pack-icon">${["💎", "💎", "💠", "👑"][index] || "💎"}</span>
                        <div class="pm-pack-gems">${pack.gems}<small>💎</small></div>
                        <span class="pm-pack-bonus ${pack.bonus ? "" : "none"}">${escapeHTML(pmT("bonus", { n: pack.bonus }))}</span>
                        <p class="pm-pack-price">${escapeHTML(pmFormatPrice(pack.price))}</p>
                        <button class="pm-btn" data-pm-pack="${pack.id}">${escapeHTML(pmT("buy"))}</button>
                    </article>`).join("")}
            </div>
        </div>

        <div class="pm-section">
            <div class="pm-redeem" id="pmRedeem">
                <div><strong>${escapeHTML(pmT("redeemTitle"))}</strong><small>${escapeHTML(pmT("redeemHint"))}</small></div>
                <div class="pm-redeem-form">
                    <input id="pmCode" type="text" maxlength="20" placeholder="XXXX-XXXX-XXXX" autocomplete="off" spellcheck="false">
                    <button class="pm-btn" id="pmRedeemBtn">${escapeHTML(pmT("redeemBtn"))}</button>
                </div>
            </div>
        </div>

        <div class="pm-section">
            <div class="pm-head"><h3>${escapeHTML(pmT("itemsTitle"))}</h3><small>${escapeHTML(pmT("itemsHint"))}</small></div>
            <div class="pm-grid">
                ${cfg.items.map((item, index) => `
                    <article class="pm-card" style="animation-delay:${index * 0.06}s">
                        <div class="pm-card-icon">${item.icon}</div>
                        <h4>${escapeHTML(PM_ITEMS[item.id][0][li])}</h4>
                        <p>${escapeHTML(PM_ITEMS[item.id][1][li])}</p>
                        <div class="pm-card-bottom">
                            <span class="pm-cost">💎 ${item.price}</span>
                            <button class="pm-btn" data-pm-item="${item.id}" ${gems < item.price ? "disabled" : ""}>${escapeHTML(pmT("buy"))}</button>
                        </div>
                    </article>`).join("")}
            </div>
        </div>

        <div class="pm-section">
            <div class="pm-head"><h3>${escapeHTML(pmT("aurasTitle"))}</h3><small>${escapeHTML(pmT("aurasHint"))}</small></div>
            <div class="pm-grid">
                ${cfg.auras.map((aura, index) => {
                    const has = owned.includes(aura.id);
                    const on = state.aura === aura.id;
                    let action;
                    if (on) action = `<button class="pm-btn ghost" data-pm-aura-off="1">${escapeHTML(pmT("unequip"))}</button>`;
                    else if (has) action = `<button class="pm-btn" data-pm-aura-on="${aura.id}">${escapeHTML(pmT("equip"))}</button>`;
                    else action = `<button class="pm-btn" data-pm-aura-buy="${aura.id}" ${gems < aura.price ? "disabled" : ""}>${escapeHTML(pmT("buy"))}</button>`;
                    return `
                    <article class="pm-card" style="animation-delay:${index * 0.06}s">
                        <div class="pm-aura-preview aura-ring aura-${aura.id}">${escapeHTML(((state.name || "П")[0] || "П").toUpperCase())}</div>
                        <h4>${escapeHTML(PM_AURAS[aura.id][0][li])}</h4>
                        <p>${escapeHTML(PM_AURAS[aura.id][1][li])}</p>
                        <div class="pm-card-bottom">
                            <span class="pm-cost">${on ? escapeHTML(pmT("active")) : has ? "✓" : "💎 " + aura.price}</span>
                            ${action}
                        </div>
                    </article>`;
                }).join("")}
            </div>
        </div>`;

    root.dataset.ready = "1";

    const balance = document.getElementById("pmBalance");
    pmCountUp(balance, previousGems, gems);
    pmShownGems = gems;
}

// ---------- действия ----------

async function pmRedeem() {
    const input = document.getElementById("pmCode");
    const code = input ? input.value.trim() : "";
    if (!code) {
        toast(pmT("codeEmpty"), "error");
        return;
    }
    const result = await runAction("redeem_code", { code: code });
    if (result && result.gemsAdded) {
        pmCelebrate("+" + result.gemsAdded + " 💎", pmT("thanks"), "💎");
    }
}

async function pmBuyItem(id) {
    const result = await runAction("buy_premium", { id: id });
    if (result) pmCelebrate(pmT("purchased"), PM_ITEMS[id][0][pmLangIndex()], (window.PREMIUM_CFG.items.find(i => i.id === id) || {}).icon);
}

async function pmBuyAura(id) {
    const result = await runAction("buy_aura", { id: id });
    if (result) pmCelebrate(pmT("auraOn"), PM_AURAS[id][0][pmLangIndex()], "✨");
}

document.addEventListener("click", event => {
    const pack = event.target.closest("[data-pm-pack]");
    const item = event.target.closest("[data-pm-item]");
    const auraBuy = event.target.closest("[data-pm-aura-buy]");
    const auraOn = event.target.closest("[data-pm-aura-on]");
    const auraOff = event.target.closest("[data-pm-aura-off]");

    if (event.target.closest("#gemPill")) {
        const nav = document.querySelector('.nav-link[data-tab="premium"]');
        if (nav) nav.click();
        return;
    }

    if (pack) {
        const data = window.PREMIUM_CFG.packs.find(p => p.id === pack.dataset.pmPack);
        if (data && data.link) {
            window.open(data.link, "_blank", "noopener");
            toast(pmT("afterPay"), "success");
            const box = document.getElementById("pmRedeem");
            if (box) {
                box.classList.remove("ping");
                void box.offsetWidth;
                box.classList.add("ping");
                box.scrollIntoView({ behavior: "smooth", block: "center" });
            }
        } else {
            toast(pmT("noLink"), "error");
        }
        return;
    }

    if (item) pmBuyItem(item.dataset.pmItem);
    if (auraBuy) pmBuyAura(auraBuy.dataset.pmAuraBuy);
    if (auraOn) runAction("set_aura", { id: auraOn.dataset.pmAuraOn });
    if (auraOff) runAction("set_aura", { id: "" });
    if (event.target.closest("#pmRedeemBtn")) pmRedeem();
});

document.addEventListener("keydown", event => {
    if (event.key === "Enter" && event.target && event.target.id === "pmCode") pmRedeem();
});

if (window.PREMIUM_CFG && typeof state !== "undefined" && state) renderPremium();
