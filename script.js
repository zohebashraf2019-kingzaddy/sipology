/* =========================================================
   SIPOLOGY — interactions
   ========================================================= */
const PHONE = "+17753910375";
const EMAIL = "sales@sipologysodas.com";
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

const smsLink = (body) => `sms:${PHONE}?&body=${encodeURIComponent(body)}`;

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove("show"), 2200);
}

/* ---------- NAV ---------- */
const nav = $("#nav");
const burger = $("#burger");
const links = $("#navLinks");
addEventListener("scroll", () => nav.classList.toggle("is-scrolled", scrollY > 30), { passive: true });
burger.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
$$("#navLinks a").forEach((a) => a.addEventListener("click", () => {
  links.classList.remove("open");
  burger.setAttribute("aria-expanded", false);
}));
$("#year").textContent = new Date().getFullYear();

/* ---------- OPEN / CLOSED (Reno = America/Los_Angeles) ---------- */
const HOURS = { open: 7.5, close: 17 }; // 7:30 AM – 5:00 PM daily
function renoNow() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles", hour: "numeric", minute: "numeric", hourCycle: "h23",
  }).formatToParts(new Date());
  const h = +parts.find((p) => p.type === "hour").value;
  const m = +parts.find((p) => p.type === "minute").value;
  return h + m / 60;
}
function fmt(t) {
  const h = Math.floor(t), m = Math.round((t - h) * 60);
  const ap = h >= 12 ? "PM" : "AM";
  return `${((h + 11) % 12) + 1}${m ? ":" + String(m).padStart(2, "0") : ""} ${ap}`;
}
function updateStatus() {
  const now = renoNow();
  const open = now >= HOURS.open && now < HOURS.close;
  const closingSoon = open && HOURS.close - now <= 0.5;
  $$("[data-status]").forEach((el) => {
    el.classList.toggle("is-open", open);
    el.classList.toggle("is-closed", !open);
    $("b", el).textContent = open ? (closingSoon ? "Closing soon" : "Open now") : "Closed now";
  });
  const detail = $("[data-status-detail]");
  if (detail) {
    detail.textContent = open
      ? `Pouring at Del Monte Plaza until ${fmt(HOURS.close)}.`
      : `Back at ${fmt(HOURS.open)}. Pop-up days may vary, so check our socials.`;
  }
}
updateStatus();
setInterval(updateStatus, 60_000);

/* ---------- MENU DATA ---------- */
const CATS = {
  soda:   { label: "Dirty Sodas",     icon: "🥤", color: "#ff2d95" },
  lemon:  { label: "Lemonades",       icon: "🍋", color: "#ffd23f" },
  water:  { label: "Sparkling Water", icon: "💧", color: "#39d0ff" },
  energy: { label: "Red Bull",        icon: "⚡", color: "#b6ff3b" },
  coffee: { label: "Coffee",          icon: "☕", color: "#e0a46b" },
  fall:   { label: "Seasonal",        icon: "🎃", color: "#ff7a3d" },
  kids:   { label: "Kids",            icon: "🧸", color: "#b56cff" },
};
const MENU = [
  // Dirty sodas — Mountain Dew
  { n: "Dewsy", c: "soda", b: "Mtn Dew" },
  { n: "Solar Flare", c: "soda", b: "Mtn Dew" },
  { n: "Sugar High", c: "soda", b: "Mtn Dew" },
  { n: "Super Nova", c: "soda", b: "Mtn Dew" },
  { n: "Dew Drop", c: "soda", b: "Mtn Dew" },
  // Coke
  { n: "Creamy Peach", c: "soda", b: "Coke" },
  { n: "Dark Harvest", c: "soda", b: "Coke" },
  { n: "Midnight Lime", c: "soda", b: "Coke" },
  { n: "Caramella", c: "soda", b: "Coke" },
  { n: "High Roller", c: "soda", b: "Coke" },
  // Dr Pepper
  { n: "Dr's Orders", c: "soda", b: "Dr Pepper" },
  { n: "Razzmatazz", c: "soda", b: "Dr Pepper" },
  { n: "Reno Rush", c: "soda", b: "Dr Pepper" },
  { n: "Fireside Pop", c: "soda", b: "Dr Pepper" },
  { n: "Summer Sweet", c: "soda", b: "Dr Pepper" },
  // Sprite
  { n: "Storm Berry", c: "soda", b: "Sprite" },
  { n: "Beachside", c: "soda", b: "Sprite" },
  { n: "Arctic Coconut", c: "soda", b: "Sprite" },
  { n: "Melted Dream", c: "soda", b: "Sprite" },
  { n: "Tidal Berry", c: "soda", b: "Sprite" },
  // Lemonades
  { n: "Pretty Little Flower", c: "lemon", b: "Real fruit" },
  { n: "Cosmic Candy", c: "lemon", b: "Real fruit" },
  { n: "Fruit Craze", c: "lemon", b: "Real fruit" },
  { n: "Candy Campout", c: "lemon", b: "Real fruit" },
  { n: "Old School Lemonade", c: "lemon", b: "Classic" },
  { n: "Pink Burst", c: "lemon", b: "Real fruit" },
  { n: "The Sip", c: "lemon", b: "Signature" },
  // Sparkling water
  { n: "Lime Light", c: "water", b: "Sparkling" },
  { n: "Cherry Island", c: "water", b: "Sparkling" },
  { n: "Pink Velvet Light", c: "water", b: "Sparkling" },
  { n: "Golden Hour", c: "water", b: "Sparkling" },
  { n: "Dragon Oasis", c: "water", b: "Sparkling" },
  // Red Bull
  { n: "Reno Sunrise", c: "energy", b: "Red Bull" },
  { n: "Summer Splash", c: "energy", b: "Red Bull" },
  { n: "Sweet Heat", c: "energy", b: "Red Bull" },
  { n: "Apple Campout", c: "energy", b: "Red Bull" },
  { n: "Dragon Berry", c: "energy", b: "Red Bull" },
  { n: "Hyper Berry", c: "energy", b: "Red Bull" },
  { n: "Strawberry Cabana", c: "energy", b: "Red Bull" },
  { n: "Aloha Charge", c: "energy", b: "Red Bull" },
  { n: "The Vibe", c: "energy", b: "Red Bull" },
  // Coffee
  { n: "Drip Coffee", c: "coffee", b: "Fresh brewed", p: "$3.50" },
  { n: "Espresso", c: "coffee", b: "Hot / iced" },
  { n: "Latte", c: "coffee", b: "Hot / iced" },
  { n: "Nitro Cold Brew", c: "coffee", b: "On tap" },
  { n: "Frappe", c: "coffee", b: "Blended" },
  { n: "Dirty Chai", c: "coffee", b: "Chai + shot" },
  { n: "Matcha Latte", c: "coffee", b: "Iced fave" },
  { n: "Hot Chocolate", c: "coffee", b: "Cozy" },
  // Seasonal (Fall Favorites board)
  { n: "Pumpkin Chai", c: "fall", b: "Fall favorite", p: "$5.50" },
  { n: "Dirty Pumpkin Chai", c: "fall", b: "Fall favorite", p: "$6.00" },
  { n: "Pumpkin Pie Latte", c: "fall", b: "Fall favorite", p: "$5.75" },
  { n: "Caramel Apple Chai", c: "fall", b: "Fall favorite", p: "$5.50" },
  { n: "Pumpkin Cream Cold Brew", c: "fall", b: "Fall favorite", p: "$5.25" },
  { n: "Handcrafted Cannoli", c: "fall", b: "Sweet treat", p: "$2.00" },
  // Kids
  { n: "Pink Potion", c: "kids", b: "Sprite" },
  { n: "Bigfoot", c: "kids", b: "Root Beer" },
  { n: "Dragon's Breath", c: "kids", b: "Sprite" },
  { n: "Troll Mud", c: "kids", b: "Root Beer" },
  { n: "Goblin Gulp", c: "kids", b: "Sprite" },
];

// group headings inside a category
const GROUP_LABEL = {
  soda: (m) => `${m.b} base`, lemon: () => "Handcrafted, made with real fruit", water: () => "Flavored sparkling water",
  energy: () => "Red Bull infusions", coffee: () => "Coffee & espresso", fall: () => "Fall favorites", kids: () => "Kids' creations",
};

/* ---------- ORDER BAG ---------- */
const bag = new Map(); // key -> {name, sub, c, qty}
function bagCount() { let n = 0; bag.forEach((v) => (n += v.qty)); return n; }
function setQty(key, info, delta) {
  const cur = bag.get(key) || { ...info, qty: 0 };
  cur.qty = Math.max(0, cur.qty + delta);
  if (cur.qty) bag.set(key, cur); else bag.delete(key);
  if (delta > 0) toast(`${info.name} added 💜`);
  renderBag();
  renderMenu();
}
function orderMessage() {
  const lines = [...bag.values()].map((v) => `• ${v.qty}x ${v.name}${v.sub ? ` (${v.sub})` : ""}`);
  const name = $("#bagName").value.trim();
  return `Hi Sipology! I'd like to place an order${name ? ` for ${name}` : ""}:\n${lines.join("\n")}\nPickup: ${$("#bagWhen").value}\nThank you! 🥤`;
}
function renderBag() {
  const n = bagCount();
  const bar = $("#bagBar");
  const wasHidden = bar.hidden;
  bar.hidden = n === 0;
  $("#bagCount").textContent = n;
  if (!wasHidden && n) { bar.classList.remove("bump"); void bar.offsetWidth; bar.classList.add("bump"); }
  $("#bagList").innerHTML = [...bag.entries()].map(([k, v]) => `
    <li style="--c:${v.c}">
      <span class="mitem__txt"><span class="mitem__name">${v.name}</span><span class="mitem__sub">${v.sub || ""}</span></span>
      <span class="qty"><button type="button" data-k="${k}" data-d="-1" aria-label="Remove one ${v.name}">−</button><b>${v.qty}</b><button type="button" class="add" data-k="${k}" data-d="1" aria-label="Add one ${v.name}">+</button></span>
    </li>`).join("") || `<li>Your order is empty.</li>`;
  $("#bagSend").href = smsLink(orderMessage());
  if (!n && !$("#bag").hidden) closeBag();
}
function openBag() { $("#bag").hidden = false; document.body.classList.add("no-scroll"); $("#bagClose").focus(); }
function closeBag() { $("#bag").hidden = true; document.body.classList.remove("no-scroll"); }
$("#bagBar").addEventListener("click", openBag);
$("#bagClose").addEventListener("click", closeBag);
$("#bag").addEventListener("click", (e) => { if (e.target.id === "bag") closeBag(); });
$("#bagList").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-k]"); if (!b) return;
  const v = bag.get(b.dataset.k); setQty(b.dataset.k, v, +b.dataset.d);
});
["#bagName", "#bagWhen"].forEach((s) => $(s).addEventListener("input", () => ($("#bagSend").href = smsLink(orderMessage()))));
$("#bagClear").addEventListener("click", () => { bag.clear(); renderBag(); renderMenu(); });
addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("#bag").hidden) closeBag(); });

/* ---------- MENU ---------- */
const tabsEl = $("#menuTabs");
const panelEl = $("#menuPanel");
const searchEl = $("#menuSearch");
let activeCat = "soda";
const keyOf = (m) => `menu:${m.n}`;

function renderTabs() {
  tabsEl.innerHTML = Object.entries(CATS).map(([k, v]) => {
    const count = MENU.filter((m) => m.c === k).length;
    return `<button class="tab" role="tab" aria-selected="${k === activeCat && !searchEl.value}" data-cat="${k}" style="--c:${v.color}">
      <span class="tab__icon">${v.icon}</span>${v.label}<small>${count} drinks</small></button>`;
  }).join("");
}
function itemRow(m) {
  const c = CATS[m.c].color, q = bag.get(keyOf(m))?.qty || 0;
  const sub = m.c === "soda" || m.c === "kids" ? `on ${m.b}` : m.b;
  return `<div class="mitem${q ? " in-bag" : ""}" style="--c:${c}">
    <span class="mitem__txt"><span class="mitem__name">${m.n}</span><span class="mitem__sub">${sub}</span></span>
    ${m.p ? `<span class="mitem__price">${m.p}</span>` : ""}
    <span class="qty">
      ${q ? `<button type="button" data-n="${m.n}" data-d="-1" aria-label="Remove one ${m.n}">−</button><b>${q}</b>` : ""}
      <button type="button" class="add" data-n="${m.n}" data-d="1" aria-label="Add ${m.n} to order">+</button>
    </span></div>`;
}
function renderMenu() {
  const q = searchEl.value.trim().toLowerCase();
  const items = q ? MENU.filter((m) => (m.n + " " + m.b + " " + CATS[m.c].label).toLowerCase().includes(q))
                  : MENU.filter((m) => m.c === activeCat);
  if (!items.length) { panelEl.innerHTML = `<p class="menu__empty">No drinks match “${searchEl.value}”. Try the Mix Lab and build your own! 🧪</p>`; return; }
  const groups = new Map();
  items.forEach((m) => {
    const g = q ? CATS[m.c].label : GROUP_LABEL[m.c](m);
    if (!groups.has(g)) groups.set(g, { c: CATS[m.c].color, items: [] });
    groups.get(g).items.push(m);
  });
  panelEl.innerHTML = `<div class="mgroups">${[...groups.entries()].map(([g, v]) =>
    `<div class="mgroup" style="--c:${v.c}"><h3>${g}<small>${v.items.length}</small></h3>${v.items.map(itemRow).join("")}</div>`).join("")}</div>`;
}
tabsEl.addEventListener("click", (e) => {
  const t = e.target.closest(".tab"); if (!t) return;
  activeCat = t.dataset.cat; searchEl.value = "";
  renderTabs(); renderMenu();
});
searchEl.addEventListener("input", () => { renderTabs(); renderMenu(); });
panelEl.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-n]"); if (!b) return;
  const m = MENU.find((x) => x.n === b.dataset.n);
  const sub = m.c === "soda" || m.c === "kids" ? `${CATS[m.c].label}, ${m.b}` : CATS[m.c].label;
  setQty(keyOf(m), { name: m.n, sub, c: CATS[m.c].color }, +b.dataset.d);
});
renderTabs();
renderMenu();
renderBag();

/* ---------- MIX LAB ---------- */
const BASES = [
  { n: "Coke", c: "#4a170c" }, { n: "Dr Pepper", c: "#6b1020" }, { n: "Mountain Dew", c: "#b6ff3b" },
  { n: "Sprite", c: "#d8ffe6" }, { n: "Root Beer", c: "#3a1a08" }, { n: "Red Bull", c: "#ffd23f" },
  { n: "Sparkling Water", c: "#cfefff" }, { n: "Lemonade", c: "#fff27a" },
];
const FLAVORS = [
  { n: "Coconut", c: "#ffffff" }, { n: "Vanilla", c: "#f3e2b5" }, { n: "Lime", c: "#9dff57" },
  { n: "Peach", c: "#ffb07a" }, { n: "Raspberry", c: "#ff2d6f" }, { n: "Strawberry", c: "#ff4466" },
  { n: "Blue Raspberry", c: "#2fb6ff" }, { n: "Mango", c: "#ffb000" }, { n: "Cherry", c: "#c8102e" },
  { n: "Pineapple", c: "#ffe04d" }, { n: "Passion Fruit", c: "#ff7a3d" }, { n: "Watermelon", c: "#ff5c7a" },
  { n: "Caramel", c: "#c47b2a" }, { n: "Blackberry", c: "#6b1a8b" },
];
const CREAMS = [
  { n: "No cream", c: "#666", none: true }, { n: "Coconut Cream", c: "#fffaf0" },
  { n: "Vanilla Sweet Cream", c: "#fff0c9" }, { n: "Half & Half", c: "#f5ead9" },
];
const EXTRAS = [
  { n: "Fresh fruit", c: "#ff7a3d" }, { n: "Fruit purée", c: "#ff2d95" },
  { n: "Sugar-free", c: "#39d0ff" }, { n: "Light ice", c: "#cfefff" },
];
const SIZES = [{ n: "Regular" }, { n: "Large" }];

const lab = { base: null, flavors: [], cream: CREAMS[0], extras: [], size: SIZES[0] };

function optBtn(item, group, pressed) {
  const dot = item.c ? "" : " no-dot";
  return `<button type="button" class="opt${dot}" style="--c:${item.c || "#fff"}" data-group="${group}" data-name="${item.n}" aria-pressed="${pressed}">${item.n}</button>`;
}
function renderLab() {
  $("#optBase").innerHTML = BASES.map((b) => optBtn(b, "base", lab.base === b)).join("");
  $("#optFlavor").innerHTML = FLAVORS.map((f) => optBtn(f, "flavor", lab.flavors.includes(f))).join("");
  $("#optCream").innerHTML = CREAMS.map((c) => optBtn(c, "cream", lab.cream === c)).join("");
  $("#optExtra").innerHTML = EXTRAS.map((x) => optBtn(x, "extra", lab.extras.includes(x))).join("");
  $("#optSize").innerHTML = SIZES.map((s) => optBtn(s, "size", lab.size === s)).join("");
  updateCup();
}
$(".lab__controls").addEventListener("click", (e) => {
  const b = e.target.closest(".opt");
  if (!b) return;
  const { group, name } = b.dataset;
  if (group === "base") lab.base = BASES.find((x) => x.n === name);
  if (group === "cream") lab.cream = CREAMS.find((x) => x.n === name);
  if (group === "size") lab.size = SIZES.find((x) => x.n === name);
  if (group === "flavor") {
    const f = FLAVORS.find((x) => x.n === name);
    if (lab.flavors.includes(f)) lab.flavors = lab.flavors.filter((x) => x !== f);
    else if (lab.flavors.length < 3) lab.flavors.push(f);
    else toast("Max 3 flavors. The lab has rules 🧪");
  }
  if (group === "extra") {
    const x = EXTRAS.find((y) => y.n === name);
    lab.extras = lab.extras.includes(x) ? lab.extras.filter((y) => y !== x) : [...lab.extras, x];
  }
  renderLab();
});

function hexToRgb(h) { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
function mix(a, b, t) {
  const A = hexToRgb(a), B = hexToRgb(b);
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("");
}

const ADJ = ["Cosmic", "Midnight", "Electric", "Neon", "Sunset", "Velvet", "Wild", "Hyper", "Biggest Little", "Golden", "Galaxy", "Sierra"];
const NOUN = ["Rush", "Dream", "Fizz", "Burst", "Potion", "Splash", "Crush", "Glow", "Wave", "Formula", "Remix", "Daze"];
function hashStr(s) { let h = 0; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) | 0; return Math.abs(h); }

function formulaName() {
  const key = [lab.base?.n, ...lab.flavors.map((f) => f.n), lab.cream.n].join("|");
  const h = hashStr(key);
  const star = lab.flavors[0]?.n.split(" ").pop() || lab.base.n.split(" ").pop();
  return `${ADJ[h % ADJ.length]} ${star} ${NOUN[(h >> 3) % NOUN.length]}`;
}
function orderText() {
  const parts = [`${lab.size.n} ${lab.base.n}`];
  if (lab.flavors.length) parts.push(lab.flavors.map((f) => f.n).join(" + "));
  if (!lab.cream.none) parts.push(lab.cream.n);
  if (lab.extras.length) parts.push(lab.extras.map((x) => x.n).join(", "));
  return parts.join(" + ");
}

const bubblesG = $("#bubbles");
function makeBubbles(n) {
  bubblesG.innerHTML = Array.from({ length: n }, () => {
    const x = 50 + Math.random() * 120, r = 2 + Math.random() * 4;
    const d = (2 + Math.random() * 3).toFixed(2), delay = (Math.random() * 3).toFixed(2);
    return `<circle class="bubble" cx="${x}" cy="${285 - Math.random() * 30}" r="${r}" fill="#fff" fill-opacity=".55" style="animation-duration:${d}s;animation-delay:-${delay}s"/>`;
  }).join("");
}

function updateCup() {
  const liq = $("#liquidRect"), cream = $("#creamRect");
  const textBtn = $("#textOrder"), copyBtn = $("#addLab");
  if (!lab.base) {
    liq.setAttribute("y", 300);
    cream.setAttribute("height", 0);
    bubblesG.innerHTML = "";
    $("#formulaName").textContent = "Pick a base to start";
    $("#formulaEq").textContent = "Your experiment shows up here.";
    textBtn.classList.add("is-disabled");
    copyBtn.classList.add("is-disabled");
    return;
  }
  const fill = lab.size.n === "Large" ? 60 : 82;
  let top = lab.base.c, bot = lab.base.c;
  lab.flavors.forEach((f, i) => {
    top = mix(top, f.c, i === 0 ? 0.55 : 0.3);
    bot = mix(bot, f.c, 0.25);
  });
  $("#liqTop").setAttribute("stop-color", top);
  $("#liqBot").setAttribute("stop-color", bot);
  liq.setAttribute("y", fill);
  if (lab.cream.none) {
    cream.setAttribute("y", fill);
    cream.setAttribute("height", 0);
  } else {
    cream.setAttribute("fill", lab.cream.c);
    cream.setAttribute("y", fill);
    cream.setAttribute("height", 34);
  }
  const fizzy = !["Lemonade"].includes(lab.base.n);
  makeBubbles(fizzy ? 18 : 6);

  $("#formulaName").textContent = formulaName();
  $("#formulaEq").textContent = orderText();
  textBtn.classList.remove("is-disabled");
  copyBtn.classList.remove("is-disabled");
  textBtn.href = smsLink(`Hi Sipology! Mix Lab order: "${formulaName()}". ${orderText()}. 🧪`);
}
$("#addLab").addEventListener("click", () => {
  if (!lab.base) return;
  const name = formulaName();
  setQty(`lab:${name}|${orderText()}`, { name: `Mix Lab: ${name}`, sub: orderText(), c: "#8b2cf5" }, 1);
});
$("#randomize").addEventListener("click", () => {
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  lab.base = pick(BASES.filter((b) => b.n !== "Lemonade" || Math.random() > .5));
  const shuffled = [...FLAVORS].sort(() => Math.random() - 0.5);
  lab.flavors = shuffled.slice(0, 1 + Math.floor(Math.random() * 3));
  lab.cream = pick(CREAMS);
  lab.extras = Math.random() > .5 ? [pick(EXTRAS)] : [];
  renderLab();
  toast("New experiment loaded 🎲");
});
renderLab();

/* ---------- QUIZ ---------- */
const QUIZ = [
  { q: "Pick your vibe today.", a: [
    { t: "Need a boost", e: "⚡", s: { energy: 2, coffee: 1 } },
    { t: "Sweet tooth", e: "🍭", s: { soda: 2, lemon: 1 } },
    { t: "Keep it light", e: "🌿", s: { water: 2, lemon: 1 } },
    { t: "Cozy mode", e: "☕", s: { coffee: 2 } },
  ]},
  { q: "Which flavor lane?", a: [
    { t: "Creamy & dreamy", e: "🍦", s: { soda: 2, coffee: 1 } },
    { t: "Fruity & bright", e: "🍓", s: { lemon: 2, energy: 1 } },
    { t: "Tropical", e: "🍍", s: { energy: 2, water: 1 } },
    { t: "Bold & roasty", e: "🔥", s: { coffee: 2 } },
  ]},
  { q: "When are you sipping?", a: [
    { t: "Morning rush", e: "🌅", s: { coffee: 2, energy: 1 } },
    { t: "Afternoon slump", e: "😮‍💨", s: { energy: 2, soda: 1 } },
    { t: "Hot day hangout", e: "☀️", s: { lemon: 2, water: 1 } },
    { t: "Anytime treat", e: "💜", s: { soda: 2 } },
  ]},
];
const RESULTS = {
  soda:   { name: "Creamy Peach", line: "A dirty soda on Coke, one of the board favorites. You're all about that sweet, creamy fizz.", cat: "Dirty Sodas" },
  lemon:  { name: "Pretty Little Flower", line: "A handcrafted lemonade made with real fruit. Bright, fresh and way too pretty to skip.", cat: "Lemonades" },
  water:  { name: "Golden Hour", line: "A flavored sparkling water for when you want flavor without the heavy stuff.", cat: "Sparkling Water" },
  energy: { name: "Aloha Charge", line: "A tropical Red Bull infusion. Instant main-character energy.", cat: "Red Bull Infusions" },
  coffee: { name: "Nitro Cold Brew", line: "Smooth, bold and on tap. Add a flavor and make it yours.", cat: "Coffee" },
};
const quizBody = $("#quizBody");
let qStep = 0, qScore = {};
function renderQuiz() {
  if (qStep >= QUIZ.length) {
    const top = Object.entries(qScore).sort((a, b) => b[1] - a[1])[0][0];
    const r = RESULTS[top];
    quizBody.innerHTML = `<div class="q__result">
      <small>Your sip is</small>
      <h3 class="wet">${r.name}</h3>
      <p>${r.line}</p>
      <div class="btns">
        <a class="btn btn--neon" href="${smsLink(`Hi Sipology! The quiz says my sip is the ${r.name} (${r.cat}). I'll take one! 💜`)}">Order it</a>
        <button class="btn btn--ghost" type="button" id="quizAgain">Retake</button>
      </div></div>`;
    $("#quizAgain").addEventListener("click", () => { qStep = 0; qScore = {}; renderQuiz(); });
    return;
  }
  const cur = QUIZ[qStep];
  quizBody.innerHTML = `
    <div class="q__progress">${QUIZ.map((_, i) => `<span class="${i <= qStep ? "on" : ""}"></span>`).join("")}</div>
    <p class="q__question">${cur.q}</p>
    <div class="q__answers">${cur.a.map((a, i) => `<button type="button" data-i="${i}"><span>${a.e}</span>${a.t}</button>`).join("")}</div>`;
}
quizBody.addEventListener("click", (e) => {
  const b = e.target.closest(".q__answers button");
  if (!b) return;
  const ans = QUIZ[qStep].a[+b.dataset.i];
  for (const [k, v] of Object.entries(ans.s)) qScore[k] = (qScore[k] || 0) + v;
  qStep++;
  renderQuiz();
});
renderQuiz();

/* ---------- FULL-SCREEN VIEWER (reels + gallery) ---------- */
const REELS = $$(".reel").map((r) => ({
  type: "video", src: r.dataset.src, thumb: $("img", r).src, title: r.dataset.title, sub: r.dataset.sub,
}));
const PHOTOS = $$(".m-item img").map((img) => ({
  type: "photo", src: img.src, thumb: img.src, title: "Sipology", sub: img.alt,
}));

const V = {
  el: $("#viewer"), stage: $("#vStage"), bars: $("#vBars"), thumbs: $("#vThumbs"),
  title: $("#vTitle"), sub: $("#vSub"), count: $("#vCount"), sound: $("#vSound"),
  prev: $("#vPrev"), next: $("#vNext"),
  list: [], i: 0, muted: false, raf: 0, timer: 0, lastFocus: null,
};
const PHOTO_MS = 5000;

function openViewer(list, i) {
  V.list = list;
  V.lastFocus = document.activeElement;
  V.el.classList.toggle("is-photo", list[0].type === "photo");
  V.bars.innerHTML = list.map(() => "<span><i></i></span>").join("");
  V.thumbs.innerHTML = list.map((m, k) =>
    `<button type="button" data-k="${k}" aria-label="Go to ${k + 1} of ${list.length}"><img src="${m.thumb}" alt="" /></button>`).join("");
  V.el.hidden = false;
  document.body.classList.add("no-scroll");
  show(i, 0);
  V.next.focus({ preventScroll: true });
}
function closeViewer() {
  stopTimers();
  V.stage.innerHTML = "";
  V.el.hidden = true;
  document.body.classList.remove("no-scroll");
  V.lastFocus?.focus({ preventScroll: true });
}
function stopTimers() { cancelAnimationFrame(V.raf); clearTimeout(V.timer); }

function show(i, dir) {
  stopTimers();
  const n = V.list.length;
  V.i = (i + n) % n;
  const m = V.list[V.i];
  V.title.textContent = m.title;
  V.sub.textContent = m.sub;
  V.count.textContent = `${V.i + 1} / ${n}`;
  $$("span", V.bars).forEach((s, k) => { s.classList.toggle("done", k < V.i); $("i", s).style.width = k < V.i ? "100%" : "0"; });
  $$("button", V.thumbs).forEach((t, k) => t.setAttribute("aria-current", k === V.i));
  $(`button[data-k="${V.i}"]`, V.thumbs)?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });

  V.stage.className = "viewer__stage" + (dir < 0 ? " from-left" : "");
  const bar = $$("span i", V.bars)[V.i];
  if (m.type === "video") {
    V.stage.innerHTML = `<video src="${m.src}" poster="${m.thumb}" playsinline preload="auto"></video>
      <span class="viewer__paused" aria-hidden="true">⏸</span>
      <button class="viewer__tap viewer__tap--l" type="button" aria-label="Previous"></button>
      <button class="viewer__tap viewer__tap--r" type="button" aria-label="Next"></button>`;
    const vid = $("video", V.stage);
    vid.muted = V.muted;
    vid.play().catch(() => { vid.muted = true; V.muted = true; syncSound(); vid.play().catch(() => {}); });
    vid.addEventListener("ended", () => show(V.i + 1, 1));
    vid.addEventListener("click", togglePause);
    const tick = () => {
      if (vid.duration) bar.style.width = (vid.currentTime / vid.duration) * 100 + "%";
      V.raf = requestAnimationFrame(tick);
    };
    tick();
  } else {
    V.stage.innerHTML = `<img src="${m.src}" alt="${m.sub}" draggable="false" />
      <button class="viewer__tap viewer__tap--l" type="button" aria-label="Previous"></button>
      <button class="viewer__tap viewer__tap--r" type="button" aria-label="Next"></button>`;
    const start = performance.now();
    const tick = (t) => {
      bar.style.width = Math.min(100, ((t - start) / PHOTO_MS) * 100) + "%";
      V.raf = requestAnimationFrame(tick);
    };
    V.raf = requestAnimationFrame(tick);
    V.timer = setTimeout(() => show(V.i + 1, 1), PHOTO_MS);
  }
  $(".viewer__tap--l", V.stage).addEventListener("click", () => show(V.i - 1, -1));
  $(".viewer__tap--r", V.stage).addEventListener("click", () => show(V.i + 1, 1));
  // preload neighbour
  const nx = V.list[(V.i + 1) % n];
  if (nx.type === "photo") new Image().src = nx.src;
}
function togglePause() {
  const vid = $("video", V.stage);
  if (!vid) return;
  if (vid.paused) { vid.play(); V.stage.classList.remove("is-paused"); }
  else { vid.pause(); V.stage.classList.add("is-paused"); }
}
function syncSound() {
  V.sound.textContent = V.muted ? "🔇" : "🔊";
  V.sound.setAttribute("aria-label", V.muted ? "Unmute" : "Mute");
}
V.sound.addEventListener("click", () => {
  V.muted = !V.muted;
  const vid = $("video", V.stage);
  if (vid) vid.muted = V.muted;
  syncSound();
});
V.prev.addEventListener("click", () => show(V.i - 1, -1));
V.next.addEventListener("click", () => show(V.i + 1, 1));
$("#vClose").addEventListener("click", closeViewer);
V.thumbs.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (b) show(+b.dataset.k, +b.dataset.k >= V.i ? 1 : -1);
});
addEventListener("keydown", (e) => {
  if (V.el.hidden) return;
  if (e.key === "Escape") closeViewer();
  else if (e.key === "ArrowRight") show(V.i + 1, 1);
  else if (e.key === "ArrowLeft") show(V.i - 1, -1);
  else if (e.key === " " && V.list[V.i].type === "video") { e.preventDefault(); togglePause(); }
});
// swipe: left/right = next/prev, down = close
let tx = 0, ty = 0;
V.el.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
V.el.addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(V.i + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) closeViewer();
});
// click backdrop to close
V.el.addEventListener("click", (e) => { if (e.target === V.el || e.target === V.stage) closeViewer(); });

$$(".reel").forEach((r, k) => r.addEventListener("click", () => { V.muted = false; syncSound(); openViewer(REELS, k); }));
$$(".m-item").forEach((m, k) => m.addEventListener("click", () => openViewer(PHOTOS, k)));
$$(".row-nav__btn").forEach((b) => b.addEventListener("click", () => {
  const row = document.getElementById(b.dataset.scroll);
  row.scrollBy({ left: +b.dataset.dir * row.clientWidth * 0.8, behavior: "smooth" });
}));

/* ---------- EVENT FORM (mailto) ---------- */
$("#eventForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target;
  let ok = true;
  $$("[required]", f).forEach((el) => {
    const bad = !el.value.trim() || (el.type === "email" && !/^\S+@\S+\.\S+$/.test(el.value));
    el.classList.toggle("invalid", bad);
    if (bad) ok = false;
  });
  const msg = $("#formMsg");
  if (!ok) { msg.style.color = "#ff7a9a"; msg.textContent = "Please fill in the highlighted fields."; return; }
  const d = Object.fromEntries(new FormData(f));
  const body =
`Hi Sipology,

I'd like to book the trailer for an event.

Name: ${d.name}
Phone: ${d.phone}
Email: ${d.email}
Event date: ${d.date}
Event type: ${d.type}
Guests: ${d.guests}

Details:
${d.details || "-"}`;
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Event booking request – ${d.type} on ${d.date}`)}&body=${encodeURIComponent(body)}`;
  msg.style.color = "";
  msg.textContent = "Opening your email app… thanks for thinking of Sipology! 💜";
});

/* ---------- REVEAL ON SCROLL ---------- */
const revealEls = $$(".section__head, .lab__grid, .quiz__card, .seasonal__grid, .reels__row, .masonry, .find__grid, .events__grid, .social__grid");
revealEls.forEach((el) => el.classList.add("reveal"));
const rObs = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); rObs.unobserve(en.target); } });
}, { threshold: 0.12 });
revealEls.forEach((el) => rObs.observe(el));

/* ---------- Hero tilt (desktop) ---------- */
const tilt = $(".tilt");
if (tilt && matchMedia("(pointer:fine)").matches) {
  const hero = $(".hero");
  hero.addEventListener("mousemove", (e) => {
    const r = hero.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    tilt.style.transform = `rotate(2.5deg) perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  });
  hero.addEventListener("mouseleave", () => { tilt.style.transform = ""; });
}
