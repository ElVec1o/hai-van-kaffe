// Every business figure is worked out by the calculator's model, so the two always agree.
import { SCENARIOS, calculate } from "../calculator/model.js";
const num = (n, d = 0) => (n < 0 ? "−" : "") + Math.abs(n).toLocaleString("en-GB", { minimumFractionDigits: d, maximumFractionDigits: d });
const kr = n => `${num(Math.round(n))} kr`;
const k = n => `${num(Math.round(n / 1000) * 1000)} kr`;
const $ = id => document.getElementById(id);
const N = SCENARIOS.normal, normal = calculate(N), at = freight => calculate({ ...N, freight });

const facts = {
  "normal.result": k(normal.result), "normal.bagLeft": kr(normal.bagLeft), "normal.cafeLeft": kr(normal.cafeLeft),
  sea: k(at(30).result - normal.result), even: num(Math.ceil(calculate({ ...N, cafeKg: 0 }).breakEvenBags / 50) * 50)
};
document.querySelectorAll("[data-n]").forEach(e => { e.textContent = facts[e.dataset.n]; });

const b = normal.bag;
const parts = [["Left for you", normal.bagLeft, "you"], ["Coffee", b.coffee], ["Air freight", b.freight], ["Card fees and packing", b.selling], ["VAT", b.vat], ["Customs agent and lab", b.batch], ["Bag, valve and label", b.pack], ["Unsold or damaged", b.lost]];
$("split").innerHTML = parts.map(([t, n, c = ""]) => `<div class="${c}"><span>${t}</span><i style="width:${n / normal.bagLeft * 100}%"></i><b>${num(n, 1)}</b></div>`).join("");

const MODES = [
  ["Shared sea container", 22, 39, "49–51 days port to port, plus handling", "Phin filters and packaging now, coffee after a taste test"],
  ["Air freight through a forwarder", 55, 105, "7–12 working days", "Every batch at the start", 1],
  ["Parcel consolidator", 90, 101, "5–15 days", "Backup if quotes come in high"],
  ["Express courier", 129, 129, "3–10 days", "Samples. Swedish customs not included"]
];
$("modes").innerHTML = MODES.map(([t, lo, hi, days, use, best]) => `<div class="mode${best ? " best" : ""}"><h3>${t}</h3><div class="bar"><i style="left:${lo / 1.4}%;width:${Math.max(1.4, (hi - lo) / 1.4)}%"></i></div><p class="cost">${lo === hi ? lo : `${lo}–${hi}`} kr a kilo</p><p>${days}</p><p>${use}</p></div>`).join("");

$("freight").innerHTML = "<thead><tr><th>Freight a kilo</th><th>Per bag</th><th>Per café kilo</th></tr></thead><tbody>" +
  [[30, " by sea"], [55, ""], [80, " assumed"], [105, ""], [130, " by courier"]].map(([f, t]) => { const r = at(f); return `<tr${f === N.freight ? ' class="now"' : ""}><td>${f}${t}</td><td>${num(Math.round(r.bagLeft))}</td><td>${num(Math.round(r.cafeLeft))}</td></tr>`; }).join("") + "</tbody>";

const top = calculate(SCENARIOS.best).result;
$("years").innerHTML = [["bad", "Bad"], ["normal", "Normal"], ["best", "Best"]].map(([id, t]) => {
  const v = SCENARIOS[id], r = calculate(v);
  const rows = [["Bags sold", num(v.bags)], ["Bag price", kr(v.bagPrice)], ["Café coffee", `${num(v.cafeKg)} kg`], ["Café price a kilo", kr(v.cafePrice)], ["Coffee cost a kilo", kr(v.coffee)], ["Freight a kilo", kr(v.freight)], ["Batch size", `${v.batchKg} kg`], ["Unsold or damaged", `${v.lost}%`], ["Revenue without VAT", k(r.revenue)]];
  return `<div class="year ${r.result < 0 ? "loss" : ""}"><h3>${t}</h3><p class="fig">${k(r.result)}</p><div class="bar"><i style="width:${Math.abs(r.result) / top * 100}%"></i></div><dl>${rows.map(([a, c]) => `<div><dt>${a}</dt><dd>${c}</dd></div>`).join("")}</dl></div>`;
}).join("");

const MONEY = [["First 200 kg batch, landed", 53], ["Reserve", 20], ["Registration, insurance, accounting", 10], ["Labels, photos, website", 10], ["Samples and test shipment", 7]];
$("money").innerHTML = MONEY.map(([t, n]) => `<div style="flex-grow:${n}"><b>${n},000</b><span>${t}</span></div>`).join("");

const PRICES = [["Johan & Nyström, blend", 118, 130], ["Gringo Nordic", 159, 209], ["This coffee", 169, 169, 1], ["TRAN, Vietnamese robusta", 179, 209], ["Drop Coffee, Kafferäven", 209, 250]];
$("prices").innerHTML = PRICES.map(([t, lo, hi, us]) => `<div class="${us ? "us" : ""}"><span>${t}</span><div class="bar"><i style="left:${(lo - 100) / 1.5}%;width:${Math.max(1.6, (hi - lo) / 1.5)}%"></i></div><b>${lo === hi ? lo : `${lo}–${hi}`} kr</b></div>`).join("");
