const r = document.getElementById("milkr");
const DRINKS = [
  [8, "Cà phê đen đá", "Svart, på is. Inget krångel.", "Black, over ice. Nothing else."],
  [55, "Cà phê sữa đá", "Klassikern: starkt kaffe, söt mjölk, is.", "The classic: strong coffee, sweet milk, ice."],
  [101, "Bạc xỉu", "Mest mjölk, med en skvätt kaffe.", "Mostly milk, with a splash of coffee."]
];
function mix() {
  const m = Number(r.value), h = m * 2, sv = document.documentElement.lang === "sv";
  document.getElementById("milk").setAttribute("y", 326 - h);
  document.getElementById("milk").setAttribute("height", h + 14);
  document.getElementById("swirl").setAttribute("y", 327 - h - 44);
  document.getElementById("swirl").style.opacity = m > 3 ? 1 : 0;
  const d = DRINKS.find(x => m < x[0]);
  document.getElementById("dname").textContent = d[1];
  document.getElementById("dtext").textContent = sv ? d[2] : d[3];
}
r.addEventListener("input", mix);
document.getElementById("lang").addEventListener("click", mix);
mix();
