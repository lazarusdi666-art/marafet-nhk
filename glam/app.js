/* =========================================================================
   МАРАФЕТ (Находка) — Glam Edition (данные строго из живого Dikidi 568375)
   ========================================================================= */

const STUDIO = {
  name: "МАРАФЕТ",
  phoneRaw: "79242566453",
  address: "г. Находка, ул. Красноармейская, 31/1, 2 этаж",
  dikidiUrl: "https://dikidi.net/568375"
};

const SERVICE_DATA = {
  nails: [
    { name: "Маникюр без покрытия", price: "1 100 ₽", sub: "30 мин • Ногтевой сервис" },
    { name: "Маникюр + Витаминный уход", price: "1 500 ₽", sub: "Ногтевой сервис" },
    { name: "Мужской маникюр", price: "1 500 ₽", sub: "30 мин • Ногтевой сервис" },
    { name: "Японский маникюр", price: "1 800 ₽", sub: "30 мин • Ногтевой сервис" },
    { name: "Бондирование ногтей", price: "2 000 ₽", sub: "40 мин • Ногтевой сервис" },
    { name: "Маникюр + покрытие гель-лак", price: "2 500 ₽", sub: "1 ч • Ногтевой сервис", hit: true },
    { name: "Коррекция нарощенных ногтей", price: "3 000 ₽", sub: "1 ч 30 мин • Ногтевой сервис" },
    { name: "Наращивание ногтей", price: "3 500 ₽", sub: "1 ч 30 мин • Ногтевой сервис" },
    { name: "Парафинотерапия", price: "500 ₽", sub: "Дополнительный уход для рук" },
    { name: "Френч", price: "300 ₽", sub: "15 мин • Дополнение к покрытию" }
  ],
  pedicure: [
    { name: "Обработка пальцев ног без покрытия", price: "1 500 ₽", sub: "30 мин • Ногтевой сервис" },
    { name: "Педикюр (полный) без покрытия гель-лак", price: "2 500 ₽", sub: "30 мин • Ногтевой сервис" },
    { name: "Обработка пальцев ног + покрытие гель-лак", price: "2 500 ₽", sub: "30 мин • Ногтевой сервис" },
    { name: "Мужской педикюр", price: "3 000 ₽", sub: "30 мин • Ногтевой сервис" },
    { name: "Педикюр (полный) + покрытие гель-лак", price: "3 300 ₽", sub: "1 ч • Ногтевой сервис", hit: true }
  ],
  brows: [
    { name: "Окрашивание ресниц", price: "400 ₽", sub: "30 мин • Бровист" },
    { name: "Коррекция бровей", price: "600 ₽", sub: "30 мин • Бровист" },
    { name: "Окрашивание бровей краской/хной", price: "600 ₽", sub: "30 мин • Бровист" },
    { name: "Архитектура + окрашивание бровей краской/хной", price: "1 200 ₽", sub: "45 мин • Бровист", hit: true },
    { name: "Долговременная укладка бровей + окрашивание, коррекция", price: "2 100 ₽", sub: "1 ч • Бровист", hit: true },
    { name: "Коррекция ресниц", price: "2 100 ₽", sub: "1 ч 30 мин • Наращивание ресниц" },
    { name: "Классика", price: "2 300 ₽", sub: "2 ч • Наращивание ресниц" },
    { name: "Ламинирование ресниц", price: "2 300 ₽", sub: "1 ч • Бровист" },
    { name: "2D", price: "2 500 ₽", sub: "2 ч • Наращивание ресниц", hit: true },
    { name: "3D", price: "2 700 ₽", sub: "2 ч • Наращивание ресниц" },
    { name: "Эффект Анимэ", price: "2 700 ₽", sub: "2 ч • Наращивание ресниц" },
    { name: "Мокрый эффект", price: "2 800 ₽", sub: "2 ч • Наращивание ресниц", hit: true }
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

const topbar = document.getElementById("topbar");
const mobileBar = document.querySelector(".mobile-bar");
const heroEl = document.getElementById("hero");
function syncHeader() {
  const y = window.scrollY;
  if (topbar) topbar.classList.toggle("scrolled", y > 36);
  if (mobileBar) {
    const threshold = heroEl ? Math.max(260, heroEl.offsetHeight * 0.55) : 360;
    mobileBar.classList.toggle("is-shown", y > threshold);
  }
}
window.addEventListener("scroll", syncHeader, { passive: true });
window.addEventListener("resize", syncHeader, { passive: true });
syncHeader();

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
  const selBox = document.getElementById("selectedBox");
  if (selBox) {
    selBox.classList.remove("flash");
    void selBox.offsetWidth;
    selBox.classList.add("flash");
  }
  if (scroll) {
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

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
      <img src="assets/pillar-tan-glam.jpg" alt="Загар и солярий в студии МАРАФЕТ" />
      <div>
        <span class="kicker">Загар и солярий</span>
        <h3>Ровный тёплый оттенок</h3>
        <p>Коврик, стикини, шапочка и очки входят в стоимость сеанса. Доступно по предварительной записи.</p>
        <div class="tan-prices">
          <div class="tan-rate">
            <strong>40 ₽</strong>
            <span>1 минута</span>
          </div>
          <div class="tan-rate tan-rate-hit">
            <strong>3 500 ₽</strong>
            <span>Абонемент 100 минут</span>
          </div>
        </div>
        <div class="tan-actions">
          <button type="button" class="btn-wa" id="tanPickBtn">Записаться в солярий</button>
          <a href="${STUDIO.dikidiUrl}" target="_blank" rel="noopener noreferrer" class="btn-ghost">Открыть Dikidi</a>
        </div>
      </div>
    `;
    priceBoard.appendChild(panel);
    panel.querySelector("#tanPickBtn")?.addEventListener("click", () => {
      selectService("Солярий (40 ₽/мин или абонемент 100 мин — 3 500 ₽)", true);
    });
    return;
  }

  const items = SERVICE_DATA[tabKey] || [];
  items.forEach((item) => {
    const row = document.createElement("div");
    row.className = "price-item glow-spot";
    bindSpotlight(row);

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

document.querySelectorAll("[data-jump-tab]").forEach((card) => {
  card.addEventListener("click", () => {
    renderPrice(card.dataset.jumpTab);
    document.getElementById("price")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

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

// ---------- НЕОНОВЫЙ СПОТЛАЙТ ПО КУРСОРУ ----------
function bindSpotlight(el) {
  el.addEventListener("pointermove", (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  });
}

document.querySelectorAll(".pillar-card, .review-card, .team-card, .preview-card, .founder-frame").forEach((el) => {
  el.classList.add("glow-spot");
  bindSpotlight(el);
});

// ---------- ПЛАВНОЕ ПОЯВЛЕНИЕ ПРИ СКРОЛЛЕ ----------
const revealTargets = document.querySelectorAll(".pillar-card, .work-tile, .review-card, .team-card, .preview-card, .std-item, .founder-frame, .award-pill");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((el, idx) => {
    el.classList.add("reveal");
    el.style.transitionDelay = `${(idx % 4) * 55}ms`;
    io.observe(el);
  });
}

// ---------- ЛАЙТБОКС ГАЛЕРЕИ ----------
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCap = document.getElementById("lightboxCap");
const lightboxClose = document.getElementById("lightboxClose");

function closeLightbox() {
  lightbox?.classList.add("hidden");
}

document.querySelectorAll(".work-tile:not(.work-tile-cta)").forEach((tile) => {
  tile.addEventListener("click", () => {
    const img = tile.querySelector("img");
    const cap = tile.querySelector("figcaption");
    if (!img || !lightbox || !lightboxImg) return;
    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt;
    if (lightboxCap) lightboxCap.textContent = cap ? cap.textContent : "";
    lightbox.classList.remove("hidden");
  });
});

lightboxClose?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

renderPrice("nails");
syncBooking();
