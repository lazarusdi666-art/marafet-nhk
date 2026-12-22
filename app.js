/* =========================================================================
   МАРАФЕТ (Находка) — Актуальные данные из Dikidi (568375) + каталога WA
   ========================================================================= */

const STUDIO = {
  name: "МАРАФЕТ",
  phoneRaw: "79242566453",
  address: "г. Находка, ул. Красноармейская, 31/1, 2 этаж",
  dikidiUrl: "https://dikidi.net/568375"
};

// 20 уникальных услуг: точные цены (WA + Dikidi) и длительность (Dikidi)
const SERVICE_DATA = {
  nails: [
    { name: "Маникюр без покрытия", price: "1 100 ₽", sub: "30 мин • Чистый гигиенический уход" },
    { name: "Мужской маникюр", price: "1 500 ₽", sub: "30 мин • Аккуратная обработка без глянца" },
    { name: "Японский маникюр", price: "1 800 ₽", sub: "30 мин • Восстановление и натуральный глянец" },
    { name: "Маникюр + покрытие гель-лак", price: "2 500 ₽", sub: "1 ч • Снятие и выравнивание по согласованию", hit: true },
    { name: "Коррекция нарощенных ногтей", price: "3 000 ₽", sub: "1 ч 30 мин • Обновление архитектуры и покрытия" },
    { name: "Наращивание ногтей", price: "3 500 ₽", sub: "1 ч 30 мин • Длина и форма под ваш запрос" },
    { name: "Добавление френча", price: "+300 ₽", sub: "15 мин • Дополнение к основному покрытию" }
  ],
  pedicure: [
    { name: "Обработка пальцев ног без покрытия", price: "1 500 ₽", sub: "30 мин • Деликатная гигиеническая обработка" },
    { name: "Педикюр полный без покрытия", price: "2 500 ₽", sub: "30 мин • Стопы и пальчики" },
    { name: "Обработка пальцев ног + гель-лак", price: "2 500 ₽", sub: "30 мин • Эстетичное покрытие на пальчиках ног" },
    { name: "Мужской педикюр", price: "3 000 ₽", sub: "30 мин • Полная гигиеническая обработка" },
    { name: "Педикюр полный + гель-лак", price: "3 300 ₽", sub: "1 ч • Комплекс стопы, пальчики и покрытие", hit: true }
  ],
  brows: [
    { name: "Коррекция + окрашивание бровей", price: "1 200 ₽", sub: "Подбор формы и оттенка (из каталога WA)" },
    { name: "Коррекция ресниц", price: "2 100 ₽", sub: "1 ч 30 мин • Освежение и доработка объёма" },
    { name: "Наращивание ресниц (классика)", price: "2 300 ₽", sub: "2 ч • Максимально естественный взгляд" },
    { name: "Ламинирование ресниц", price: "2 300 ₽", sub: "1 ч • Изгиб и уход за своими ресницами" },
    { name: "Наращивание ресниц 2D", price: "2 500 ₽", sub: "2 ч • Аккуратная выразительность", hit: true },
    { name: "Наращивание ресниц 3D", price: "2 700 ₽", sub: "2 ч • Насыщенный объём" },
    { name: "Эффект аниме", price: "2 700 ₽", sub: "2 ч • Лучики и графичный акцент" },
    { name: "Мокрый эффект", price: "2 800 ₽", sub: "2 ч • Трендовый фактурный взгляд", hit: true }
  ]
};

const state = {
  tab: "nails",
  selectedService: "Маникюр + покрытие гель-лак — 2 500 ₽",
  timeWindow: "Ближайшее окошко",
  clientName: ""
};

const toastEl = document.getElementById("toast");
let toastTimer;
function showToast(text) {
  if (!toastEl) return;
  toastEl.textContent = text;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
}

// ---------- ПЛАВАЮЩАЯ ШАПКА ----------
const topbar = document.getElementById("topbar");
function syncHeader() {
  if (!topbar) return;
  topbar.classList.toggle("scrolled", window.scrollY > 36);
}
window.addEventListener("scroll", syncHeader, { passive: true });
syncHeader();

// ---------- ЗАЯВКА ----------
const selectedLabelEl = document.getElementById("selectedServiceLabel");
const previewTextEl = document.getElementById("previewText");
const nameInput = document.getElementById("clientName");

function buildMessage() {
  const who = state.clientName.trim() ? `Меня зовут ${state.clientName.trim()}. ` : "";
  return (
    `Здравствуйте! ${who}Хочу навести марафет в студии:\n` +
    `• Услуга: ${state.selectedService}\n` +
    `• Удобное время: ${state.timeWindow}\n\n` +
    `Подскажите, пожалуйста, ближайшие свободные окошки.`
  );
}

function syncBooking() {
  if (selectedLabelEl) selectedLabelEl.textContent = state.selectedService;
  if (previewTextEl) previewTextEl.textContent = buildMessage();
}

function selectService(label, scroll = false) {
  state.selectedService = label;
  syncBooking();
  showToast(`Выбрано: ${label}`);
  if (scroll) {
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

// ---------- ПРАЙС ----------
const priceBoard = document.getElementById("priceBoard");
const priceNote = document.getElementById("priceNote");
const tabButtons = document.querySelectorAll(".tab");

function renderPrice(tabKey) {
  state.tab = tabKey;
  tabButtons.forEach((btn) => {
    const active = btn.dataset.tab === tabKey;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });

  if (priceNote) priceNote.classList.toggle("hidden", tabKey === "tan");
  if (!priceBoard) return;
  priceBoard.innerHTML = "";

  if (tabKey === "tan") {
    const panel = document.createElement("div");
    panel.className = "tan-panel";
    panel.innerHTML = `
      <img src="assets/pillar-tan.jpg" alt="Загар в студии МАРАФЕТ" />
      <div>
        <span class="kicker">Направление «Загар»</span>
        <h3>Ровный тёплый оттенок</h3>
        <p>Актуальные программы, длительность сеанса и свободные окошки на загар уточняются у администратора в WhatsApp или Telegram.</p>
        <div class="tan-actions">
          <a href="${STUDIO.dikidiUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary">Навести марафет через Dikidi</a>
          <button type="button" class="btn-wa" id="tanPickBtn">Навести марафет через WhatsApp</button>
        </div>
      </div>
    `;
    priceBoard.appendChild(panel);
    panel.querySelector("#tanPickBtn")?.addEventListener("click", () => {
      selectService("Загар — уточнить стоимость и окошки", true);
    });
    return;
  }

  const items = SERVICE_DATA[tabKey] || [];
  items.forEach((item) => {
    const row = document.createElement("div");
    row.className = "price-item";

    const info = document.createElement("div");
    info.className = "price-info";

    const nameRow = document.createElement("div");
    nameRow.className = "price-name";
    nameRow.textContent = item.name;
    if (item.hit) {
      const badge = document.createElement("span");
      badge.className = "tag-hit";
      badge.textContent = "Хит";
      nameRow.appendChild(badge);
    }

    const sub = document.createElement("div");
    sub.className = "price-sub";
    sub.textContent = item.sub;

    info.append(nameRow, sub);

    const right = document.createElement("div");
    right.className = "price-right";

    const val = document.createElement("span");
    val.className = "price-val";
    val.textContent = item.price;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-pick";
    btn.textContent = "Выбрать";
    btn.addEventListener("click", () => {
      selectService(`${item.name} — ${item.price}`, true);
    });

    right.append(val, btn);
    row.append(info, right);
    priceBoard.appendChild(row);
  });
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => renderPrice(btn.dataset.tab));
});

// Переход из карточек направлений к нужному табу прайса
document.querySelectorAll("[data-jump-tab]").forEach((card) => {
  card.addEventListener("click", () => {
    renderPrice(card.dataset.jumpTab);
    document.getElementById("price")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// ---------- КОНТРОЛЫ ЗАЯВКИ ----------
nameInput?.addEventListener("input", (e) => {
  state.clientName = e.target.value;
  syncBooking();
});

document.querySelectorAll("#timeChips .chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll("#timeChips .chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    state.timeWindow = chip.dataset.time;
    syncBooking();
  });
});

document.getElementById("sendWaBtn")?.addEventListener("click", () => {
  const url = `https://wa.me/${STUDIO.phoneRaw}?text=${encodeURIComponent(buildMessage())}`;
  window.open(url, "_blank", "noopener,noreferrer");
});

document.getElementById("copyMsgBtn")?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(buildMessage());
    showToast("Текст заявки скопирован");
  } catch {
    showToast("Скопируйте текст из поля выше");
  }
});

document.getElementById("copyAddrBtn")?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(STUDIO.address);
    showToast("Адрес скопирован");
  } catch {
    showToast(STUDIO.address);
  }
});

// ---------- INIT ----------
renderPrice("nails");
syncBooking();
