import { FIELDS, SCENARIOS, calculate } from "./model.js";
const NAMES = { bad: "Bad", normal: "Normal", best: "Best", custom: "Custom" };
const KEY = "coffee-custom-case";
const $ = id => document.getElementById(id);
const kr = n => `${Math.round(n) < 0 ? "−" : ""}${Math.abs(Math.round(n)).toLocaleString("en-GB")} kr`;
const clamp = (k, n) => Math.min(FIELDS[k].max, Math.max(FIELDS[k].min, Number.isFinite(n) ? n : FIELDS[k].min));

let custom = { ...SCENARIOS.normal };
try {
  const saved = JSON.parse(localStorage.getItem(KEY)) || {};
  for (const k in FIELDS) if (typeof saved[k] === "number") custom[k] = clamp(k, saved[k]);
} catch {}
let active = "normal";
const values = () => (active === "custom" ? custom : SCENARIOS[active]);

for (const id in NAMES) {
  const b = document.createElement("button");
  b.type = "button"; b.id = `case-${id}`; b.setAttribute("role", "radio");
  b.innerHTML = `<b>${NAMES[id]}</b><span></span>`;
  b.onclick = () => { active = id; fill(); render(); };
  $("cases").append(b);
}
$("cases").addEventListener("keydown", e => {
  const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
  if (!step) return;
  e.preventDefault();
  const ids = Object.keys(NAMES), b = $(`case-${ids[(ids.indexOf(active) + step + 4) % 4]}`);
  b.click(); b.focus();
});

const groups = {};
for (const [k, f] of Object.entries(FIELDS)) {
  if (!groups[f.group]) {
    groups[f.group] = document.createElement("fieldset");
    groups[f.group].innerHTML = `<legend>${f.group}</legend>`;
    $("inputs").append(groups[f.group]);
  }
  const attrs = `min="${f.min}" max="${f.max}" step="${f.step}"`;
  const row = document.createElement("div");
  row.className = "row";
  row.innerHTML = `<label for="${k}">${f.label}</label><input type="range" id="${k}-r" ${attrs} aria-label="${f.label}, slider"><div class="num"><input type="number" id="${k}" min="${f.min}" max="${f.max}" step="any" inputmode="decimal"><span>${f.unit}</span></div>`;
  groups[f.group].append(row);
  const change = (from, to) => {
    if (from.value === "") return;                    // still typing
    if (active !== "custom") { custom = { ...values() }; active = "custom"; }
    custom[k] = clamp(k, Number(from.value));
    to.value = custom[k];
    try { localStorage.setItem(KEY, JSON.stringify(custom)); } catch {}
    render();
  };
  const [range, num] = [row.querySelector("[type=range]"), row.querySelector("[type=number]")];
  range.addEventListener("input", () => change(range, num));
  num.addEventListener("input", () => change(num, range));
  num.addEventListener("change", () => { num.value = values()[k]; });
}
$("inputs").addEventListener("submit", e => e.preventDefault());

function fill() {
  for (const k in FIELDS) $(k).value = $(`${k}-r`).value = values()[k];
}
function render() {
  for (const id in NAMES) {
    const b = $(`case-${id}`), on = id === active;
    b.setAttribute("aria-checked", on); b.tabIndex = on ? 0 : -1;
    b.querySelector("span").textContent = kr(calculate(id === "custom" ? custom : SCENARIOS[id]).result);
  }
  const v = values(), r = calculate(v);
  $("result").textContent = kr(r.result);
  $("result").className = `big ${r.result < 0 ? "neg" : "pos"}`;
  $("verdict").textContent =
    r.bagLeft <= 0 ? "Every 250 g bag loses money at these numbers." :
    r.cafeLeft <= 0 && v.cafeKg > 0 ? "Café sales lose money at these numbers. Raise the café price or cut freight." :
    r.result < 0 ? "Each sale makes money, but not enough of them to cover the monthly costs." :
    v.pay > 0 ? "This is left after paying yourself." : "This has to cover your own pay too.";
  const facts = [
    ["Revenue, excl. VAT", kr(r.revenue)], ["Coffee to import", `${Math.round(r.kg).toLocaleString("en-GB")} kg`],
    ["Left per 250 g bag", kr(r.bagLeft)], ["Left per café kg", kr(r.cafeLeft)],
    ["Bags needed to break even", r.breakEvenBags === null ? "Not possible" : `${r.breakEvenBags.toLocaleString("en-GB")} a year`]
  ];
  $("facts").innerHTML = facts.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("");
  const L = { vat: "VAT", coffee: "Coffee", freight: "Air freight", batch: "Customs agent and lab test", pack: "Bag and label", lost: "Unsold or damaged", selling: "Card fees and packing" };
  const one = n => `${n < 0 ? "−" : ""}${Math.abs(n).toFixed(1)} kr`;
  $("split").innerHTML = `<tr class="total"><td>Customer pays</td><td>${one(v.bagPrice)}</td></tr>` +
    Object.entries(r.bag).map(([k, n]) => `<tr><td>${L[k]}</td><td>${one(n)}</td></tr>`).join("") +
    `<tr class="total"><td>Left for you</td><td class="${r.bagLeft < 0 ? "neg" : "pos"}">${one(r.bagLeft)}</td></tr>`;
}
fill(); render();
