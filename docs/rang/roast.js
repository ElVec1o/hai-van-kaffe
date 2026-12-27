const slider = document.getElementById("min");
const STAGES = [ // from minute, colour, Swedish, English
  [0, [139, 158, 94], ["Grönt", "Bönan är hård och luktar gräs."], ["Green", "The bean is hard and smells of grass."]],
  [4, [214, 178, 92], ["Gult", "Vattnet ångar bort. Det doftar bröd."], ["Yellow", "The water steams off. It smells of bread."]],
  [7, [160, 100, 52], ["Brunt", "Sockret bryns och bönan börjar svälla."], ["Brown", "The sugars brown and the bean starts to swell."]],
  [9, [112, 62, 34], ["Första knäcken", "Bönan spricker med ett knaster. Strax efter tas Brygg ut."], ["First crack", "The bean pops open with a crackle. Brygg comes out soon after."]],
  [11.5, [66, 34, 22], ["Mörkt", "Mindre syra, mer mörk choklad. Här tas Phin ut."], ["Dark", "Less acidity, more dark chocolate. Phin comes out here."]],
  [13.3, [28, 18, 18], ["Bränt", "För långt. Nu smakar det mest kol."], ["Burnt", "Too far. Now it mostly tastes of charcoal."]]
];
const $id = id => document.getElementById(id);
$id("heat").innerHTML = Array.from({ length: 16 }, (_, i) => `<path d="M200 22V-6" transform="rotate(${i * 22.5} 200 200)"/>`).join("");
function roast() {
  const m = Number(slider.value);
  let i = STAGES.findLastIndex(s => m >= s[0]);
  const a = STAGES[i], z = STAGES[i + 1] || a, f = z === a ? 0 : (m - a[0]) / (z[0] - a[0]);
  $id("bb").style.fill = `rgb(${a[1].map((v, n) => Math.round(v + (z[1][n] - v) * f)).join()})`;
  const grow = 0.86 + 0.2 * Math.min(1, m / 11);
  $id("bigbean").style.transform = `rotate(${28 + m * 14}deg) scale(${grow})`;
  $id("round").setAttribute("gradientTransform", `rotate(${-28 - m * 14} .5 .5)`);   // keep the light in one place
  $id("seam").style.strokeWidth = m >= 9 ? 17 : 9;
  $id("heat").style.opacity = 0.15 + m / 17;
  const sv = document.documentElement.lang === "sv", t = a[sv ? 2 : 3];
  $id("mm").textContent = `${Math.floor(m)}:${String(Math.round(m % 1 * 60) % 60).padStart(2, "0")}`;
  $id("stage").textContent = t[0]; $id("stext").textContent = t[1];
}
slider.addEventListener("input", roast);
$id("lang").addEventListener("click", roast);
roast();
