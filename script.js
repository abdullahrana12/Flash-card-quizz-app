const STORAGE_KEY = "flashcards-v1";
const defaultCards = [
  { q: "What does HTML stand for?", a: "HyperText Markup Language" },
  { q: "Which CSS property changes text color?", a: "color" },
  { q: "What does JS method push() do?", a: "Adds an item to the end of an array" },
  { q: "What does Git command 'git commit' do?", a: "Saves staged changes to the repository history" }
];

let cards = load();
let index = 0;
let showingAnswer = false;
let editingIndex = null; // null = adding a new card

const $ = (id) => document.getElementById(id);
const card = $("card"), cardText = $("cardText"), cardSide = $("cardSide");
const dialog = $("dialog"), confirmDialog = $("confirmDialog");

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved)) return saved;
  } catch (e) { /* use defaults */ }
  return defaultCards.slice();
}
function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cards)); } catch (e) {}
}

function render(animate) {
  const hasCards = cards.length > 0;
  $("quiz").hidden = !hasCards;
  $("empty").hidden = hasCards;
  if (!hasCards) return;

  index = Math.min(Math.max(index, 0), cards.length - 1);
  const c = cards[index];
  $("counter").textContent = `Card ${index + 1} of ${cards.length}`;
  cardSide.textContent = showingAnswer ? "Answer" : "Question";
  cardText.textContent = showingAnswer ? c.a : c.q;
  card.classList.toggle("flipped", showingAnswer);
  $("showBtn").textContent = showingAnswer ? "Hide answer" : "Show answer";
  $("prevBtn").disabled = index === 0;
  $("nextBtn").disabled = index === cards.length - 1;

  if (animate) {
    card.classList.remove("flip-anim");
    void card.offsetWidth;
    card.classList.add("flip-anim");
  }
}

function go(step) {
  const next = index + step;
  if (next < 0 || next >= cards.length) return;
  index = next;
  showingAnswer = false;
  render(false);
}

function openForm(editIdx) {
  editingIndex = editIdx;
  $("dialogTitle").textContent = editIdx === null ? "Add card" : "Edit card";
  $("qInput").value = editIdx === null ? "" : cards[editIdx].q;
  $("aInput").value = editIdx === null ? "" : cards[editIdx].a;
  dialog.showModal();
  $("qInput").focus();
}

$("showBtn").addEventListener("click", () => { showingAnswer = !showingAnswer; render(true); });
$("prevBtn").addEventListener("click", () => go(-1));
$("nextBtn").addEventListener("click", () => go(1));
$("addBtn").addEventListener("click", () => openForm(null));
$("emptyAddBtn").addEventListener("click", () => openForm(null));
$("editBtn").addEventListener("click", () => openForm(index));
$("cancelBtn").addEventListener("click", () => dialog.close());

$("form").addEventListener("submit", () => {
  const q = $("qInput").value.trim();
  const a = $("aInput").value.trim();
  if (!q || !a) return;
  if (editingIndex === null) {
    cards.push({ q, a });
    index = cards.length - 1;
  } else {
    cards[editingIndex] = { q, a };
  }
  showingAnswer = false;
  save();
  render(false);
});

$("deleteBtn").addEventListener("click", () => confirmDialog.showModal());
$("confirmNo").addEventListener("click", () => confirmDialog.close());
$("confirmYes").addEventListener("click", () => {
  cards.splice(index, 1);
  showingAnswer = false;
  save();
  confirmDialog.close();
  render(false);
});

// Keyboard shortcuts: arrows to navigate, space to flip
document.addEventListener("keydown", (e) => {
  if (dialog.open || confirmDialog.open || cards.length === 0) return;
  if (e.target.tagName === "BUTTON" && e.key === " ") return;
  if (e.key === "ArrowRight") go(1);
  else if (e.key === "ArrowLeft") go(-1);
  else if (e.key === " ") { e.preventDefault(); showingAnswer = !showingAnswer; render(true); }
});

render(false);

// ---- Dark / light theme ----
const THEME_KEY = "flashcards-theme";
const themeBtn = $("themeBtn");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeBtn.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", theme === "dark");
}
function initialTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") return saved;
  } catch (e) {}
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
themeBtn.addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
});
applyTheme(initialTheme());
