// --- DOM ---
const $ = id => document.getElementById(id);
const balanceEl = $("balance");
const spentTodayEl = $("spentToday");
const spentWeekEl = $("spentWeek");
const spentMonthEl = $("spentMonth");
const totalInEl = $("totalIn");
const totalOutEl = $("totalOut");
const historyEl = $("history");
const emptyEl = $("empty");
const addForm = $("addForm");
const amountEl = $("amount");
const noteEl = $("note");
const dateEl = $("date");
const clearAllBtn = $("clearAllBtn");
const typeExpenseEl = $("typeExpense");
const typeIncomeEl = $("typeIncome");
const categoryExpenseEl = $("categoryExpense");
const categoryIncomeEl = $("categoryIncome");
const budgetForm = $("budgetForm");
const budgetInput = $("budgetInput");
const budgetInfoEl = $("budgetInfo");
const budgetTextEl = $("budgetText");
const budgetPercentEl = $("budgetPercent");
const budgetBarEl = $("budgetBar");
const budgetLeftEl = $("budgetLeft");
const budgetPerDayEl = $("budgetPerDay");
const sortSelectEl = $("sortSelect");
const submitBtn = $("submitBtn");
const recurDaysEl = $("recurDays");
const recurFreqEl = $("recurFreq");
const recurFormEl = $("recurForm");
const cancelEditBtn = $("cancelEditBtn");
const filterSelectEl = $("filterSelect");
const goalForm = $("goalForm");
const goalNameEl = $("goalName");
const goalTargetEl = $("goalTarget");
const goalListEl = $("goalList");
const searchInputEl = $("searchInput");
const breakdownEl = $("breakdown");
const breakdownPeriodEl = $("breakdownPeriod");
const undoBar = $("undoBar");
const undoBtn = $("undoBtn");
const undoTextEl = $("undoText");
const monthLabelEl = $("monthLabel");
const prevMonthEl = $("prevMonth");
const nextMonthEl = $("nextMonth");
const quickListEl = $("quickList");
const quickFormEl = $("quickForm");
const quickEditBtn = $("quickEditBtn");
const themeBtn = $("themeBtn");
const debtFormEl = $("debtForm");
const debtSummaryEl = $("debtSummary");
const catBudgetListEl = $("catBudgetList");
const catBudgetFormEl = $("catBudgetForm");
const goalSubmitBtn = $("goalSubmitBtn");
const goalCancelBtn = $("goalCancelBtn");
const lowBannerEl = $("lowBanner");
const lowInput = $("lowInput");
const lowFormEl = $("lowForm");
const recurTypeEl = $("recurType");
const recurCategoryEl = $("recurCategory");
const recurCategoryIncomeEl = $("recurCategoryIncome");
const dailyInput = $("dailyInput");
const dailyInfoEl = $("dailyInfo");
const dailyTextEl = $("dailyText");
const dailyPercentEl = $("dailyPercent");
const dailyBarEl = $("dailyBar");
const dailyStreakEl = $("dailyStreak");
const dailyFormEl = $("dailyForm");
const quickTypeEl = $("quickType");
const paymentEl = $("payment");
const paymentStatsEl = $("paymentStats");
const quickCategoryEl = $("quickCategory");
const quickCategoryIncomeEl = $("quickCategoryIncome");
const quickNoteEl = $("quickNote");
const quickPaymentEl = $("quickPayment");
const recurAmountEl = $("recurAmount");
const recurListEl = $("recurList");
const debtListEl = $("debtList");
const recurNoteEl = $("recurNote");
const quickAmountEl = $("quickAmount");
const debtWhoEl = $("debtWho");
const debtAmountEl = $("debtAmount");
const debtDirEl = $("debtDir");
const debtNoteEl = $("debtNote");
const catBudgetCategoryEl = $("catBudgetCategory");
const catBudgetAmountEl = $("catBudgetAmount");
const recurPaymentEl = $("recurPayment");
const exportBtnEl = $("exportBtn");

// --- localStorage KEYS ---
const DAILY_KEY = "monArgentDaily";
const LOW_KEY = "monArgentLow";
const CATBUDGET_KEY = "monArgentCatBudgets";
const BUDGET_KEY = "monArgentBudget";
const RECUR_KEY = "monArgentRecur";
const THEME_KEY = "monArgentTheme";
const GOALS_KEY = "monArgentGoals";
const STORAGE_KEY = "monArgent";
const QUICK_KEY = "monArgentQuick";
const DEBT_KEY = "monArgentDebts";

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    const v = JSON.parse(raw);
    if (v === null || v === undefined) return fallback;
    // If we expect an array but got something else, ignore it
    if (Array.isArray(fallback) && !Array.isArray(v)) return fallback;
    // If we expect an object but got something else, ignore it
    if (typeof fallback === "object" && fallback !== null && !Array.isArray(fallback) && typeof v !== "object") return fallback;
    return v;
  } catch {
    return fallback;
  }
}

let daily = loadJSON(DAILY_KEY, null); // { limit, since }
let catBudgets = loadJSON(CATBUDGET_KEY, {}); // { food: 10000, ... }
let debts = loadJSON(DEBT_KEY, []); // { id, dir, who, amount, note, date, paid }
let quicks = loadJSON(QUICK_KEY, []); // { id, amount, category, note }
let goals = loadJSON(GOALS_KEY, []);
const savedTheme = localStorage.getItem(THEME_KEY);
let recurs = loadJSON(RECUR_KEY, []);
let lowLimit = Number(localStorage.getItem(LOW_KEY)) || 0;
let budget = Number(localStorage.getItem(BUDGET_KEY)) || 0;
let transactions = loadJSON(STORAGE_KEY, []);

let viewYear = new Date().getFullYear();
let viewMonth = new Date().getMonth();

let quickEditing = false;
let undoData = null;// function that restores the last deleted item
let undoTimer = null;
let editingId = null;
let editingGoalId = null;

const icons = { transport: "🚕", food: "🍔", internet: "📱", sortie: "🎉", pocket: "👛", job: "🛠️", epargne: "🐷", autre: "📦", orange:"🟠", airtel: "🔴", moov: "🔵", card: "💳", cash: "💵"};

const names = { transport:"Taxi / Transport", food:"Food", internet:"Credit / Internet", sortie:"Sortie", pocket:"Argent de poche", job:"Petit job", epargne:"Épargne", autre:"Autre", orange:"Orange Money", airtel:"Airtel Money", moov:"Moov Money", card: "Carte / Virement" };

const freqNames = { daily: "chaque jour", weekly: "chaque semaine", monthly: "chaque mois" };

const paymentNames = { cash:"Espèces", orange:"Orange Money", airtel:"Airtel Money", moov:"Moov Money", card:"Carte / Virement", autre:"Autre" };

if (budget > 0) budgetInput.value = budget;
if (lowLimit > 0) lowInput.value = lowLimit;
if (daily) dailyInput.value = daily.limit;

const money = n => `${n.toLocaleString("fr-FR")} FCFA`;
// lowercase + remove accents, so "cafe" matches "Café"
const normalize = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

// --- DATA ---
function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

function saveRecurs() {
  localStorage.setItem(RECUR_KEY, JSON.stringify(recurs));
}

function saveGoals() {
  localStorage.setItem(GOALS_KEY, JSON.stringify(goals));
}

function saveQuicks() {
  localStorage.setItem(QUICK_KEY, JSON.stringify(quicks));
}

function saveDebts() {
  localStorage.setItem(DEBT_KEY, JSON.stringify(debts));
}

function saveCatBudgets() {
  localStorage.setItem(CATBUDGET_KEY, JSON.stringify(catBudgets));
}

// --- UPDATE ---
function updateBalance() {
  let totalOut = 0;
  let totalInc = 0;
  let totalTransfer = 0;
  for (let t of transactions) {
    if (t.type === "expense") totalOut += t.amount;
    else if (t.type === "transfer") totalTransfer += t.amount;
    else totalInc += t.amount;
  }
  let rest = totalInc - totalOut - totalTransfer;
  balanceEl.classList.remove("income","expense");
  if (rest > 0) balanceEl.classList.add("income");
  if (rest < 0) balanceEl.classList.add("expense");
  balanceEl.textContent = money(rest);
  totalInEl.textContent = money(totalInc);
  totalOutEl.textContent = money(totalOut);
}

function updateStats() {
  let expToday = 0;
  let expWeek = 0;
  let expMonth = 0;

  for (const t of transactions) {
    if (t.type !== "expense") continue;
    if (inPeriod(t.date, "today")) expToday += t.amount;
    if (inPeriod(t.date, "week"))  expWeek  += t.amount;
    if (inPeriod(t.date, "month")) expMonth += t.amount;
  }

  spentTodayEl.textContent = money(expToday);
  spentWeekEl.textContent = money(expWeek);
  spentMonthEl.textContent = money(expMonth);
}

// --- TIME ---
function inPeriod(dateStr, period) {
  if (period === "all") return true;

  const d = new Date(dateStr + "T00:00:00");
  const now = new Date();

  if (period === "today") return d.toDateString() === now.toDateString();

  if (period === "month") {
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }

  if (period === "week") {
    const start = new Date(now);
    start.setDate(now.getDate() - (now.getDay() === 0 ? 6 : now.getDay() - 1));
    start.setHours(0, 0, 0, 0);
    const end = new Date(start);
    end.setDate(start.getDate() + 7);
    return d >= start && d < end;
  }

  return false;
}

function inViewMonth(dateStr) {
  const d = new Date(dateStr + "T00:00:00");
  return d.getMonth() === viewMonth && d.getFullYear() === viewYear;
}

function isCurrentMonth() {
  const now = new Date();
  return viewYear === now.getFullYear() && viewMonth === now.getMonth();
}

function monthName() {
  const s = new Date(viewYear, viewMonth, 1).toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function changeMonth(delta) {
  const d = new Date(viewYear, viewMonth + delta, 1);
  viewYear = d.getFullYear();
  viewMonth = d.getMonth();
  monthLabelEl.textContent = monthName();
  renderBreakdown();
  renderBudget();
  renderCatBudgets();
}

function nextDate(dateStr, freq, days) {
  const d = new Date(dateStr + "T00:00:00");
  if (freq === "daily") {
    const allowed = days && days.length ? days : [0, 1, 2, 3, 4, 5, 6];
    do { d.setDate(d.getDate() + 1); } while (!allowed.includes(d.getDay()));
  }
  else if (freq === "weekly") {
    d.setDate(d.getDate() + 7);
  }
  else { // monthly
    const day = d.getDate();
    d.setDate(1);
    d.setMonth(d.getMonth() + 1);
    const last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    d.setDate(Math.min(day, last));
  }

  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().split("T")[0];
}

// 2026-12-18 -> "18 déc."
function formatDate(dateStr) {
  return new Date(dateStr + "T00:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
}
// Adds every entry that is due, including ones missed while the app was closed

function applyRecurs() {
  const todayStr = today();
  let added = false;
  let n = 0;
  for (const r of recurs) {
    let guard = 0;
    while (r.next <= todayStr && guard++ < 90) {
      transactions.push({
        id: Date.now() + Math.random(),
        type: r.type || "expense",
        amount: r.amount,
        category: r.category,
        note: r.note,
        date: r.next,
        payment: r.payment || "cash"
      });
      r.next = nextDate(r.next, r.freq, r.days);
      added = true;
    }
  }
  if (added) {
    save();
    saveRecurs();
  }
}
// today if it matches one of the chosen days, otherwise the next matching day
function firstMatch(days) {
  if (!days || !days.length) return today();
  let d = today();
  while (!days.includes(new Date(d + "T00:00:00").getDay())) d = nextDate(d, "daily", days);
  return d;
}

// --- RENDERS ---
function renderRecurs() {
  recurListEl.replaceChildren();
  for (const r of recurs) {
    const row = document.createElement("div");
    row.className = "recurItem";

    const info = document.createElement("span");
    const order = [1, 2, 3, 4, 5, 6, 0];
    const dayNames = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];
    const when = r.freq === "daily"
      ? order.filter(d => (r.days || []).includes(d)).map(d => dayNames[d]).join(", ")
      : freqNames[r.freq];
    const sign = r.type === "income" ? "+ " : "";
    info.textContent = `${icons[r.category] || "📦"} ${sign}${money(r.amount)} · ${when}`;
    const small = document.createElement("small");
    small.textContent = `${r.note ? r.note + " · " : ""}Prochain : ${r.next}`;
    info.appendChild(small);

    const del = document.createElement("button");
    del.type = "button";
    del.className = "deleteBtn";
    del.textContent = "✕";
    del.addEventListener("click", () => {
      if (!confirm("Supprimer cette dépense récurrente ?")) return
      recurs = recurs.filter(x => x.id !== r.id);
      saveRecurs();
      renderRecurs();
    });

    row.append(info, del);
    recurListEl.appendChild(row);
  }
}

function renderBreakdown() {
  breakdownEl.replaceChildren();
  // Add up expenses per category
  const totals = {};
  let sum = 0;
  for (const t of transactions) {
    if (t.type !== "expense") continue;
    const p = breakdownPeriodEl.value;
    if (p === "month" ? !inViewMonth(t.date) : !inPeriod(t.date, p)) continue;
    totals[t.category] = (totals[t.category] || 0) + t.amount;
    sum += t.amount;
  }

  // Biggest first
  const entries = Object.entries(totals).sort((a, b) => b[1] - a[1]);

  if (entries.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "Aucune dépense sur cette période";
    breakdownEl.appendChild(empty);
    return;
  }

  for (const [category, amount] of entries) {
    const percent = Math.round((amount / sum) * 100);

    const row = document.createElement("div");
    row.className = "catRow";

    const top = document.createElement("div");
    top.className = "catTop";

    const label = document.createElement("span");
    label.textContent = `${icons[category] || "📦"} ${names[category] || category}`;
    const pct = document.createElement("small");
    pct.textContent = `${percent}%`;
    label.appendChild(pct);

    const value = document.createElement("span");
    value.className = "catAmount";
    value.textContent = money(amount);

    top.append(label, value);

    const barBg = document.createElement("div");
    barBg.className = "catBarBg";

    const bar = document.createElement("div");
    bar.className = `catBar cat-${category}`;
    bar.style.width = `${percent}%`;

    barBg.appendChild(bar);
    row.append(top, barBg);
    breakdownEl.appendChild(row);
  }
}

function renderBudget() {
  if (budget <= 0) {
    budgetInfoEl.hidden = true;
    return;
  }
  budgetInfoEl.hidden = false;

  let spent = 0;
  for (const t of transactions) {
    if (t.type === "expense" && inViewMonth(t.date)) spent += t.amount;
  }

  const percent = Math.round((spent / budget) * 100);
  const left = budget - spent;

  budgetTextEl.textContent = `${monthName()} : ${money(spent)} sur ${money(budget)}`;
  budgetPercentEl.textContent = `${percent}%`;

  budgetBarEl.style.width = `${Math.min(percent, 100)}%`;
  budgetBarEl.className = "budgetBar " + (percent >= 100 ? "over" : percent >= 75 ? "warn" : "ok");

  budgetPerDayEl.textContent = "";
  if (left >= 0) {
    budgetLeftEl.textContent = `Il te reste ${money(left)}`;
    budgetLeftEl.className = "budgetLine";

    // Per-day hint only makes sense for the current month
    if (isCurrentMonth()) {
      const now = new Date();
      const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
      const daysLeft = daysInMonth - now.getDate() + 1;
      budgetPerDayEl.textContent = `Soit environ ${money(Math.floor(left / daysLeft))} par jour pendant ${daysLeft} jour(s).`;
    }
  } else {
    budgetLeftEl.textContent = `Budget dépassé de ${money(-left)} ⚠️`;
    budgetLeftEl.className = "budgetLine over";
  }
}

function renderGoals() {
  goalListEl.replaceChildren();

  for (const g of goals) {
    const percent = g.target > 0 ? Math.round((g.saved / g.target) * 100) : 0;

    const box = document.createElement("div");
    box.className = "goalItem";

    const top = document.createElement("div");
    top.className = "budgetTop";
    const text = document.createElement("span");
    text.textContent = `${g.name} : ${money(g.saved)} sur ${money(g.target)}`;
    const pct = document.createElement("strong");
    pct.textContent = `${percent}%`;
    top.append(text, pct);

    const barBg = document.createElement("div");
    barBg.className = "budgetBarBg";
    const bar = document.createElement("div");
    bar.className = "budgetBar ok";
    bar.style.width = `${Math.min(percent, 100)}%`;
    barBg.appendChild(bar);

    const line = document.createElement("p");
    line.className = "budgetLine";
    line.textContent = g.saved >= g.target
      ? "Objectif atteint 🎉"
      : `Il te manque ${money(g.target - g.saved)}`;

    const form = document.createElement("form");
    form.className = "goalAddForm";
    const input = document.createElement("input");
    input.type = "number";
    input.inputMode = "decimal";
    input.min = "0";
    input.step = "any";
    input.placeholder = "Montant";

    const paySelect = document.createElement("select");
    paySelect.className = "goalPay";
    for (const [key, label] of Object.entries(paymentNames)) {
      const opt = document.createElement("option");
      opt.value = key;
      opt.textContent = label;
      paySelect.appendChild(opt);
    }
    paySelect.value = localStorage.getItem("lastPayment") || "cash";
    paySelect.addEventListener("change", () => {
      localStorage.setItem("lastPayment", paySelect.value);
    });

    const add = document.createElement("button");
    add.type = "submit";
    add.className = "primary";
    add.textContent = "+ Épargner";
    form.append(input, paySelect, add);

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const amount = parseFloat(input.value);
      if (!amount || amount <= 0) {
        alert("Mets un montant valide ! Ex : 2000");
        return;
      }
      g.saved += amount;
      saveGoals();

      transactions.push({
        id: Date.now() + Math.random(),
        type: "transfer",
        amount,
        category: "epargne",
        note: g.name,
        date: today(),
        payment: paySelect.value
      });
      save();
      render();
      renderGoals();
    });

    const del = document.createElement("button");
    del.type = "button";
    del.className = "danger goalDel";
    del.textContent = "Supprimer";
    del.addEventListener("click", () => {
      if (!confirm(`Supprimer l'objectif "${g.name}" ?`)) return;
  
      const index = goals.findIndex(x => x.id === g.id);
      if (index === -1) return;
      const removed = goals[index];
      goals.splice(index, 1);
      saveGoals();
      renderGoals();
    
      showUndo(`Objectif "${removed.name}" supprimé`, () => {
        goals.splice(index, 0, removed);
        saveGoals();
        renderGoals();
      });
    });

    const edit = document.createElement("button");
    edit.type = "button";
    edit.textContent = "✏️ Modifier";
    edit.addEventListener("click", () => startGoalEdit(g));
    
    const actions = document.createElement("div");
    actions.className = "goalActions";
    actions.append(edit, del);
    
    box.append(top, barBg, line, form, actions);
    goalListEl.appendChild(box);
  }
}

function renderQuicks() {
  quickListEl.replaceChildren();

  if (quicks.length === 0) {
    const p = document.createElement("p");
    p.className = "empty";
    p.textContent = "Appuie sur Modifier pour créer ton premier bouton";
    quickListEl.appendChild(p);
    return;
  }

  for (const q of quicks) {
    const btn = document.createElement("button");
    const span = document.createElement("span");
    btn.type = "button";
    btn.classList.add("quickBtn");
    if (quickEditing) {
      btn.classList.add("deleting");
    }
    btn.classList.add(q.type);
    const label = `${icons[q.category] || "📦"} ${q.note ? q.note + " · " : ""}${money(q.amount)}`;
    span.textContent = label;
    btn.textContent = quickEditing ? `✕ ` : "";
    btn.appendChild(span);
    btn.addEventListener("click", () => quickEditing ? quickDelete(q) : quickAdd(q));
    quickListEl.appendChild(btn);
  }
}

function renderDebts() {
  const list = debtListEl;
  list.replaceChildren();

  let owedToMe = 0;
  let iOwe = 0;
  for (const d of debts) {
    if (d.paid) continue;
    if (d.dir === "owedToMe") owedToMe += d.amount;
    else iOwe += d.amount;
  }
  debtSummaryEl.replaceChildren();
  
  for (const [cls, label, value] of [
    ["in", "On me doit", owedToMe],
    ["out", "Je dois", iOwe]
  ]) {
    const box = document.createElement("div");
    box.className = cls;
    box.append(label);                       // text node, no HTML parsing
  
    const strong = document.createElement("strong");
    strong.textContent = money(value);
  
    box.appendChild(strong);
    debtSummaryEl.appendChild(box);
  }

  // unpaid first, newest first
  const sorted = [...debts].reverse().sort((a, b) => a.paid - b.paid);

  for (const d of sorted) {
    const row = document.createElement("div");
    row.className = `debtItem ${d.dir}${d.paid ? " paid" : ""}`;

    const info = document.createElement("div");
    info.className = "debtInfo";
    const who = document.createElement("strong");
    who.textContent = d.dir === "owedToMe" ? `${d.who} me doit` : `Je dois à ${d.who}`;
    const small = document.createElement("small");
    small.textContent = `${d.note ? d.note + " · " : ""}${d.date}`;
    info.append(who, small);

    const amt = document.createElement("span");
    amt.className = "debtAmt";
    amt.textContent = money(d.amount);

    const pay = document.createElement("button");
    pay.type = "button";
    pay.className = "payBtn";
    pay.textContent = d.paid ? "↩" : "✓";
    pay.setAttribute("aria-label", d.paid ? "Annuler le remboursement" : "Marquer comme remboursé");
    pay.addEventListener("click", () => {
      d.paid = !d.paid;
      saveDebts();
      renderDebts();
    });

    const del = document.createElement("button");
    del.type = "button";
    del.className = "deleteBtn";
    del.textContent = "✕";
    del.addEventListener("click", () => {
      const index = debts.findIndex(x => x.id === d.id);
      if (index === -1) return;
      const removed = debts[index];
      debts.splice(index, 1);
      saveDebts();
      renderDebts();

      showUndo("Dette supprimée", () => {
        debts.splice(index, 0, removed);
        saveDebts();
        renderDebts();
      });
    });

    row.append(info, amt, pay, del);
    list.appendChild(row);
  }
}

function renderCatBudgets() {
  catBudgetListEl.replaceChildren();

  // spent per category, in the month shown by the arrows
  const spent = {};
  for (const t of transactions) {
    if (t.type === "expense" && inViewMonth(t.date)) {
      spent[t.category] = (spent[t.category] || 0) + t.amount;
    }
  }

  for (const [cat, limit] of Object.entries(catBudgets)) {
    const used = spent[cat] || 0;
    const percent = limit > 0 ? Math.round((used / limit) * 100) : 0;
    const left = limit - used;

    const box = document.createElement("div");
    box.className = "catBudgetItem";

    const top = document.createElement("div");
    top.className = "budgetTop";
    const text = document.createElement("span");
    text.textContent = `${icons[cat] || "📦"} ${names[cat] || cat} : ${money(used)} sur ${money(limit)}`;
    const pct = document.createElement("strong");
    pct.textContent = `${percent}%`;

    const del = document.createElement("button");
    del.type = "button";
    del.className = "deleteBtn";
    del.textContent = "✕";
    del.addEventListener("click", () => {
      const removed = catBudgets[cat];
      delete catBudgets[cat];
      saveCatBudgets();
      renderCatBudgets();

      showUndo(`Budget ${names[cat] || cat} supprimé`, () => {
        catBudgets[cat] = removed;
        saveCatBudgets();
        renderCatBudgets();
      });
    });
    top.append(text, pct, del);

    const barBg = document.createElement("div");
    barBg.className = "budgetBarBg";
    const bar = document.createElement("div");
    bar.className = "budgetBar " + (percent >= 100 ? "over" : percent >= 75 ? "warn" : "ok");
    bar.style.width = `${Math.min(percent, 100)}%`;
    barBg.appendChild(bar);

    const line = document.createElement("p");
    line.className = left >= 0 ? "budgetLine" : "budgetLine over";
    line.textContent = left >= 0
      ? `Il reste ${money(left)}`
      : `Dépassé de ${money(-left)} ⚠️`;

    box.append(top, barBg, line);
    catBudgetListEl.appendChild(box);
  }
}

function renderLowBalance() {
  let rest = 0;
  for (const t of transactions) {
    rest += t.type === "income" ? t.amount : -t.amount;
  }

  if (lowLimit > 0 && rest < lowLimit) {
    lowBannerEl.hidden = false;
    lowBannerEl.textContent = rest < 0
      ? `⚠️ Tu es à découvert : ${money(rest)}`
      : `⚠️ Attention, il ne te reste que ${money(rest)}`;
  } else {
    lowBannerEl.hidden = true;
  }
}

function renderDaily() {
  if (!daily) {
    dailyInfoEl.hidden = true;
    return;
  }
  dailyInfoEl.hidden = false;

  const used = spentOn(today());
  const percent = daily.limit > 0? Math.round((used / daily.limit) * 100) : 0;

  dailyTextEl.textContent = `Aujourd'hui : ${money(used)} sur ${money(daily.limit)}`;
  dailyPercentEl.textContent = `${percent}%`;
  dailyBarEl.style.width = `${Math.min(percent, 100)}%`;
  dailyBarEl.className = "budgetBar " + (percent >= 100 ? "over" : percent >= 75 ? "warn" : "ok");

  // streak: days in a row under the limit, going back from today,
  // never earlier than the day the limit was set
  let streak = 0;
  let day = today();
  while (day >= daily.since && spentOn(day) <= daily.limit) {
    streak++;
    day = addDays(day, -1);
  }

  dailyStreakEl.textContent = used > daily.limit
    ? `Limite dépassée de ${money(used - daily.limit)} ⚠️ Série remise à 0`
    : streak === 0
      ? "Commence ta série aujourd'hui 💪"
      : `🔥 ${streak} jour(s) de suite sous ta limite`;
  dailyStreakEl.className = used > daily.limit ? "budgetLine over" : "budgetLine";
}

function renderPaymentStats() {
  if (!paymentStatsEl) return;
  paymentStatsEl.replaceChildren();

  const totals = {};
  for (const t of transactions) {
    if (t.type !== "expense") continue;
    if (!inViewMonth(t.date)) continue;
    const p = t.payment || "cash";
    totals[p] = (totals[p] || 0) + t.amount;
  }

  const entries = Object.entries(totals).sort((a, b) => b[1] - a[1]);

  if (entries.length === 0) {
    const p = document.createElement("p");
    p.className = "hint";
    p.textContent = "Aucune dépense ce mois-ci";
    paymentStatsEl.appendChild(p);
    return;
  }

  for (const [p, sum] of entries) {
    const row = document.createElement("div");
    row.className = "payRow";

    const label = document.createElement("span");
    label.textContent = paymentNames[p] || p;

    const value = document.createElement("strong");
    value.textContent = money(sum);

    row.append(label, value);
    paymentStatsEl.appendChild(row);
  }
}

function render() {
  updateBalance();
  renderLowBalance();
  updateStats();
  renderBreakdown();
  renderBudget();
  renderDaily();
  renderCatBudgets();
  renderPaymentStats();
  // history 
  historyEl.innerHTML = "";
  const shown = sortedTransactions();
  emptyEl.style.display = shown.length === 0 ? "block" : "none";
  emptyEl.textContent = transactions.length === 0
    ? "Aucune opération pour l'instant"
    : "Aucune opération pour ce filtre";
  for (const t of shown) {
    let listEl = document.createElement("li");
    let iconSpanEl = document.createElement("span");
    let amountSpanEl = document.createElement("span");
    let divEl = document.createElement("div");
    let strongEl = document.createElement("strong");
    let smallEl = document.createElement("small");
    let buttonEl = document.createElement("button");
    let line1 = document.createElement("span");
    let line2 = document.createElement("span");
    
    listEl.classList.add("item",t.type);
    iconSpanEl.classList.add("icon");
    amountSpanEl.classList.add("amount");
    divEl.classList.add("info");
    buttonEl.classList.add("deleteBtn");
    
    iconSpanEl.textContent = icons[t.category] || "📦";
    amountSpanEl.textContent = (t.type === "income" ? "+ " : t.type === "transfer" ? "→ " : "− ") + money(t.amount);
    strongEl.textContent = names[t.category];
    smallEl.innerHTML = "";
    line1.textContent = t.note || t.date;
    line2.textContent = t.note ? `${paymentNames[t.payment || "cash"]} · ${formatDate(t.date)}` : paymentNames[t.payment || "cash"];
    line2.style.opacity = "0.5";
    smallEl.append(line1, document.createElement("br"), line2);
    buttonEl.textContent = "✕";
    
    buttonEl.addEventListener("click", (e) => {
      e.stopPropagation();
      deleteTransaction(t.id);
    });
    listEl.classList.toggle("editing", t.id === editingId);
    if (t.type !== "transfer") {
      listEl.addEventListener("click", () => startEdit(t));
    }
    divEl.appendChild(strongEl);
    divEl.appendChild(smallEl);
    listEl.appendChild(iconSpanEl);
    listEl.appendChild(divEl);
    listEl.appendChild(amountSpanEl);
    listEl.appendChild(buttonEl);
    historyEl.appendChild(listEl);
  }
}

// ---------- Remember last payment ----------
function rememberPayment(select) {
  // On load: restore last choice
  const last = localStorage.getItem("lastPayment");
  if (last) select.value = last;

  // On change: save new choice
  select.addEventListener("change", () => {
    localStorage.setItem("lastPayment", select.value);
  });
}

function matchesFilter(t) {
  const v = filterSelectEl.value;
  if (v === "expense" || v === "income") {
    if (t.type !== v) return false;
  } else if (v.startsWith("payment-")) {
    const want = v.replace("payment-", "");
    if ((t.payment || "cash") !== want) return false;
  } else if (v !== "all" && t.category !== v) {
    return false;
  }

  const q = normalize(searchInputEl.value.trim());
  if (!q) return true;

  const text = normalize(`${t.note || ""} ${names[t.category] || ""} ${paymentNames[t.payment] || ""} ${t.amount} ${t.date}`);
  return text.includes(q) || String(t.amount).includes(q.replace(/\s/g, ""));
}

function showToast(msg){
  const el = $("toast");
  el.textContent = msg;
  el.classList.add("show");
  setTimeout(()=> el.classList.remove("show"), 2500);
}

// --- Export CSV ---
function exportCSV() {
  if (!confirm("Exporter les transactions ?")) return
  let data = transactions;
  try {
    data = transactions.filter(t => matchesFilter(t));
  } catch(e) {
    data = transactions;
  }

  // Safety: if filter gave 0 but you HAVE transactions, export all
  if (data.length === 0 && transactions.length > 0) {
    data = transactions;
    showToast("Filtre vide, export de tout l'historique");
  }

  const rows = [["Date", "Type", "Catégorie", "Note", "Montant", "Payé avec"]];

  data.forEach(t => {
    rows.push([
      t.date,
      t.type === "income" ? "Revenu" : t.type === "transfer" ? "Épargne" : "Dépense",
      t.category,
      (t.note || "").replace(/"/g, '""'),
      t.amount,
      paymentNames[t.payment || "cash"]
    ]);
  });

  // Turn rows into CSV: "a","b" + new line + "c","d"
  const csv = rows.map(r => r.map(c => `"${c}"`).join(",")).join("\n");
  
  // Make it a file, with BOM so Excel shows é correctly
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" });
  
  // Get a temporary download link for that file
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `depenses-${today()}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(()=> URL.revokeObjectURL(url), 1000);

  showToast(`✅ ${data.length} transactions exportées`);
}

function sortedTransactions() {
  const list = transactions.filter(matchesFilter).reverse(); // newest added first
  switch (sortSelectEl.value) {
    case "dateDesc":
      return list.sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
    case "dateAsc":
      return list.sort((a, b) => a.date.localeCompare(b.date) || a.id - b.id);
    case "amountDesc":
      return list.sort((a, b) => b.amount - a.amount);
    case "amountAsc":
      return list.sort((a, b) => a.amount - b.amount);
    default:
      return list;
  }
}

function startGoalEdit(g) {
  editingGoalId = g.id;
  goalNameEl.value = g.name;
  goalTargetEl.value = g.target;
  goalSubmitBtn.textContent = "💾 Enregistrer";
  goalCancelBtn.hidden = false;
  goalForm.scrollIntoView({ behavior: "smooth" });
  goalNameEl.focus();
}

function stopGoalEdit() {
  editingGoalId = null;
  goalForm.reset();
  goalSubmitBtn.textContent = "+ Ajouter";
  goalCancelBtn.hidden = true;
}

function quickAdd(q) {
  const t = {
    id: Date.now() + Math.random(),
    type: q.type,
    amount: q.amount,
    category: q.category,
    payment: q.payment || "cash",
    note: q.note,
    date: today()
  };
  transactions.push(t);
  save();
  render();

  showUndo(`${money(q.amount)} ajouté`, () => {
    transactions = transactions.filter(x => x.id !== t.id);
    save();
    render();
  });
}

function quickDelete(q) {
  const index = quicks.findIndex(x => x.id === q.id);
  quicks.splice(index, 1);
  saveQuicks();
  renderQuicks();

  showUndo("Bouton supprimé", () => {
    quicks.splice(index, 0, q);
    saveQuicks();
    renderQuicks();
  });
}

// money spent on one day (savings are not counted as spending)
function spentOn(dateStr) {
  let sum = 0;
  for (const t of transactions) {
    if (t.type === "expense" && t.category !== "epargne" && t.date === dateStr) sum += t.amount;
  }
  return sum;
}

function addDays(dateStr, n) {
  const d = new Date(dateStr + "T00:00:00");
  d.setDate(d.getDate() + n);
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().split("T")[0];
}

function today() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().split("T")[0];
}

function startEdit(t) {
  editingId = t.id;
  (t.type === "expense" ? typeExpenseEl : typeIncomeEl).checked = true;
  (t.type === "expense" ? categoryExpenseEl : categoryIncomeEl).value = t.category;
  amountEl.value = t.amount;
  noteEl.value = t.note || "";
  dateEl.value = t.date;
  paymentEl.value = t.payment || "cash";
  submitBtn.textContent = "💾 Enregistrer";
  cancelEditBtn.hidden = false;
  render(); // highlights the item being edited
  addForm.scrollIntoView({ behavior: "smooth" });
  amountEl.focus();
}

function stopEdit() {
  editingId = null;
  addForm.reset();
  submitBtn.textContent = "+ Ajouter";
  cancelEditBtn.hidden = true;
  render();
}

function addTransaction() {
  let date = dateEl.value || today();
  let note = noteEl.value.trim();
  let amount = parseFloat(amountEl.value);
  let type = typeExpenseEl.checked ?"expense" : "income";
  let category = type === "expense" ? categoryExpenseEl.value : categoryIncomeEl.value;
  let payment = paymentEl ? paymentEl.value : "cash";
  if (!amount || amount <= 0) {
    alert("Mets un montant valide ! Ex : 1500");
    return
  }
  if (editingId) {
    const t = transactions.find(x => x.id === editingId);
    if (t) Object.assign(t, { type, amount, category, note, date, payment });
  } else {
    transactions.push({ id: Date.now() + Math.random(), type, amount, category, note, date, payment });
  }
  save();
  stopEdit(); // resets the form and re-renders
}

function showUndo(text, restore) {
  undoTextEl.textContent = text;
  undoData = restore;
  undoBar.hidden = false;
  clearTimeout(undoTimer);
  undoTimer = setTimeout(hideUndo, 6000);
}

function hideUndo() {
  undoBar.hidden = true;
  undoData = null;
  clearTimeout(undoTimer);
}

function deleteTransaction(id) {
  if (!confirm("Supprimer la transaction ?")) return;
  if (id === editingId) stopEdit();

  const index = transactions.findIndex(t => t.id === id);
  if (index === -1) return;

  const removed = transactions[index];
  transactions.splice(index, 1);
  save();
  render();

  showUndo("Transaction supprimée", () => {
    transactions.splice(index, 0, removed);
    save();
    render();
  });
}

addForm.addEventListener("submit", (e) => {
  e.preventDefault();
  addTransaction();
});

clearAllBtn.addEventListener("click", () => {
  if (!confirm("Supprimer toutes les transactions ?")) return;
  hideUndo();
  transactions = [];
  stopEdit();
  save();
});

breakdownPeriodEl.addEventListener("change", renderBreakdown);

budgetForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = parseFloat(budgetInput.value);

  if (!value || value <= 0) {
    // Empty or 0 removes the budget
    budget = 0;
    localStorage.removeItem(BUDGET_KEY);
    budgetInput.value = "";
  } else {
    budget = value;
    localStorage.setItem(BUDGET_KEY, String(value));
  }
  renderBudget();
});

sortSelectEl.addEventListener("change", render);
filterSelectEl.addEventListener("change", render);
quickTypeEl.addEventListener("change",() =>{
  const income = quickTypeEl.value === "income";
  quickCategoryEl.hidden = income;
  quickCategoryIncomeEl.hidden = !income;
})
cancelEditBtn.addEventListener("click", stopEdit);
goalCancelBtn.addEventListener("click", stopGoalEdit);

// --- SAVINGS GOALS ---
goalForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = goalNameEl.value.trim();
  const target = parseFloat(goalTargetEl.value);
  if (!name || !target || target <= 0) {
    alert("Mets un nom et un montant valide ! Ex : Téléphone, 50000");
    return;
  }
  if (editingGoalId) {
    const g = goals.find(x => x.id === editingGoalId);
    if (g) { 
      g.name = name;
      g.target = target;
    } // saved amount is kept
  } else {
    goals.push({ 
      id: Date.now() + Math.random(),
      name,
      target,
      saved: 0 
    });
  }
  saveGoals();
  renderGoals();
  stopGoalEdit();
});

undoBtn.addEventListener("click", () => {
  if (!undoData) return;
  undoData();
  hideUndo();
});

prevMonthEl.addEventListener("click", () => changeMonth(-1));
nextMonthEl.addEventListener("click", () => changeMonth(1));
monthLabelEl.textContent = monthName();

// --- THEME ---
const phoneDark = window.matchMedia("(prefers-color-scheme: dark)");
function currentTheme() {
  return document.documentElement.dataset.theme || (phoneDark.matches ? "dark" : "light");
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeBtn.textContent = theme === "dark" ? "☀️" : "🌙";
  document.querySelector('meta[name="theme-color"]')
    .setAttribute("content", theme === "dark" ? "#14171f" : "#f5f6fa");
}

if (savedTheme) document.documentElement.dataset.theme = savedTheme;
applyTheme(currentTheme());

themeBtn.addEventListener("click", () => {
  const next = currentTheme() === "dark" ? "light" : "dark";
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
});

searchInputEl.addEventListener("input", render);

// --- RECURRING ---
// { id, amount, category, note, freq, next }  next = next date to add (YYYY-MM-DD)

const updateDays = () => { 
  recurDaysEl.hidden = recurFreqEl.value !== "daily"; 
};
const updateType = () => {
  const income = recurTypeEl.value === "income";
  recurCategoryEl.hidden = income;
  recurCategoryIncomeEl.hidden = !income;
};
recurTypeEl.addEventListener("change", updateType);
recurFreqEl.addEventListener("change", updateDays);
recurFormEl.addEventListener("submit", (e) => {
  e.preventDefault();
  const amount = parseFloat(recurAmountEl.value);
  if (!amount || amount <= 0) {
    alert("Mets un montant valide ! Ex : 500");
    return;
  }

  const freq = recurFreqEl.value;
  const days = [...recurDaysEl.querySelectorAll("input:checked")].map(x => Number(x.value));
  if (freq === "daily" && days.length === 0) {
    alert("Choisis au moins un jour !");
    return;
  }
  
  recurs.push({
    id: Date.now() + Math.random(),
    amount,
    type: recurTypeEl.value,
    category: recurTypeEl.value === "income" ? recurCategoryIncomeEl.value : recurCategoryEl.value,
    payment: recurPaymentEl.value,
    note: recurNoteEl.value.trim(),
    freq,
    days,
    next: freq === "daily" ? firstMatch(days) : today()
  });
  applyRecurs();
  saveRecurs();
  renderRecurs();
  render();
  e.target.reset();
  updateDays();
  updateType();
  quickTypeEl.dispatchEvent(new Event("change"));
});

// --- QUICK ADD ---
quickEditBtn.addEventListener("click", () => {
  quickEditing = !quickEditing;
  quickFormEl.hidden = !quickEditing;
  quickEditBtn.textContent = quickEditing ? "Terminé" : "Modifier";
  renderQuicks();
});

quickFormEl.addEventListener("submit", (e) => {
  e.preventDefault();
  const amount = parseFloat(quickAmountEl.value);
  if (!amount || amount <= 0) {
    alert("Mets un montant valide ! Ex : 500");
    return;
  }
  quicks.push({
    id: Date.now() + Math.random(),
    type: quickTypeEl.value,
    amount,
    category: quickTypeEl.value === "income" ? quickCategoryIncomeEl.value : quickCategoryEl.value,
    note: quickNoteEl.value.trim(),
    payment: quickPaymentEl.value
  });
  saveQuicks();
  renderQuicks();
  quickFormEl.reset();
});

// --- DEBTS ---
debtFormEl.addEventListener("submit", (e) => {
  e.preventDefault();
  const who = debtWhoEl.value.trim();
  const amount = parseFloat(debtAmountEl.value);
  if (!who || !amount || amount <= 0) {
    alert("Mets un nom et un montant valide ! Ex : Kevin, 2000");
    return;
  }
  debts.push({
    id: Date.now() + Math.random(),
    dir: debtDirEl.value,
    who,
    amount,
    note: debtNoteEl.value.trim(),
    date: today(),
    paid: false
  });
  saveDebts();
  renderDebts();
  e.target.reset();
});

lowFormEl.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = parseFloat(lowInput.value);

  if (!value || value <= 0) {
    // Empty or 0 turns the alert off
    lowLimit = 0;
    localStorage.removeItem(LOW_KEY);
    lowInput.value = "";
  } else {
    lowLimit = value;
    localStorage.setItem(LOW_KEY, String(value));
  }
  renderLowBalance();
});

dailyFormEl.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = parseFloat(dailyInput.value);

  if (!value || value <= 0) {
    // Empty or 0 removes the limit
    daily = null;
    localStorage.removeItem(DAILY_KEY);
    dailyInput.value = "";
  } else {
    daily = { limit: value, since: daily ? daily.since : today() }; // changing the limit keeps your streak
    localStorage.setItem(DAILY_KEY, JSON.stringify(daily));
  }
  renderDaily();
});

exportBtnEl.addEventListener("click", exportCSV);

// --- CATEGORY BUDGETS ---
catBudgetFormEl.addEventListener("submit", (e) => {
  e.preventDefault();
  const amount = parseFloat(catBudgetAmountEl.value);
  if (!amount || amount <= 0) {
    alert("Mets une limite valide ! Ex : 10000");
    return;
  }
  catBudgets[catBudgetCategoryEl.value] = amount;
  saveCatBudgets();
  renderCatBudgets();
  e.target.reset();
});

rememberPayment(paymentEl);
rememberPayment(quickPaymentEl);
rememberPayment(recurPaymentEl);
renderDebts();
renderQuicks();
applyRecurs();
updateType();
renderRecurs();
renderGoals();
updateDays();
render();

// --- PWA SHORTCUTS ---
// ?add=1 comes from manifest shortcut "Ajouter une dépense"
// ?view=goals comes from manifest shortcut "Objectifs"
const params = new URLSearchParams(location.search);

if (params.get("add") === "1") {
  // scroll to the add form and focus the amount
  addForm.scrollIntoView({ behavior: "smooth" });
  amountEl.focus();
}

if (params.get("view") === "goals") {
  // scroll to goals section
  goalForm.scrollIntoView({ behavior: "smooth" });
}