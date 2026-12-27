// Draws the coffee bag, with its one-way valve, into every <div data-bag="Phin" data-brand="...">.
const PHOTO_DIR = new URL("../photos/", document.currentScript.src).href;
// photo: file, then x, y and width of the whole picture; the bag shows the part between y 196 and 330
const VIEW = ["mountains-s", 0, 196, 300];
const BRANDS = {
  "Hải Vân Kaffe": { Phin: ["#1d1a1c", "#fff", "#c8372d", VIEW], Brygg: ["#e9e2d2", "#1b2a28", "#1f5a52", VIEW] },
  "Fika Đá": { Phin: ["#e2231a", "#fff", "#1d1210", VIEW], Brygg: ["#a9dcf5", "#1d1210", "#e2231a", VIEW] },
  "Rang": { Phin: ["#0c1238", "#fff", "#e04a12", ["beans", -40, 170, 380]], Brygg: ["#1d35e0", "#fff", "#0c1238", ["cherries", -10, 150, 320]] },
  "Sông Hàn": { Phin: ["#17101f", "#ffb43a", "#5b2a5e", ["river", -90, -190, 520]], Brygg: ["#ffb43a", "#231338", "#231338", ["river", -90, -190, 520]] }
};
window.drawBags = shown => document.querySelectorAll("[data-bag]").forEach((el, i) => {
  const name = el.dataset.bag, brand = el.dataset.brand, label = shown || brand, id = `bag${i}`;
  const [base, ink, band, [file, px, py, pw]] = (BRANDS[brand] || BRANDS["Hải Vân Kaffe"])[name];
  const dark = name === "Phin";
  const kind = dark ? "Robusta" : "Arabica";
  el.innerHTML = `<svg viewBox="0 0 300 430" role="img" aria-label="${label}: ${name}, ${kind}, 250 g">
  <defs>
    <clipPath id="${id}c"><path id="${id}p" d="M34 22Q150 16 266 22L270 60Q284 210 276 372 274 404 262 410 150 420 38 410 26 404 24 372 16 210 30 60Z"/></clipPath>
    <linearGradient id="${id}s"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset=".09" stop-color="#fff" stop-opacity=".2"/><stop offset=".2" stop-color="#000" stop-opacity=".06"/><stop offset=".62" stop-color="#fff" stop-opacity=".1"/><stop offset=".86" stop-color="#000" stop-opacity=".14"/><stop offset=".94" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></linearGradient>
    <linearGradient id="${id}v" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".16" stop-color="#000" stop-opacity=".22"/><stop offset=".26" stop-color="#fff" stop-opacity=".06"/><stop offset=".85" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient>
    <radialGradient id="${id}g"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
    <radialGradient id="${id}d" cx=".38" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#d5d3cd"/><stop offset="1" stop-color="#8d8b86"/></radialGradient>
  </defs>
  <ellipse cx="150" cy="412" rx="140" ry="15" fill="url(#${id}g)"/>
  <g clip-path="url(#${id}c)">
    <rect width="300" height="430" fill="${base}"/>
    <svg y="196" width="300" height="134" viewBox="0 196 300 134"><image href="${PHOTO_DIR}${file}.webp" x="${px}" y="${py}" width="${pw}" height="900" preserveAspectRatio="xMinYMin meet"/></svg>
    <rect y="330" width="300" height="100" fill="${band}"/>
    <g fill="${ink}" text-anchor="middle"><text x="150" y="152" font-size="52" font-weight="700" class="bag-name">${label}</text><text x="150" y="182" font-size="20" font-weight="600">${name}</text></g>${el.dataset.stamp ? `<g transform="translate(205 262) rotate(-12)" text-anchor="middle" fill="#0c1238"><rect x="-68" y="-30" width="136" height="60" rx="5" fill="#fff"/><text y="-7" font-size="13" font-weight="600">Rostat</text><text y="18" font-size="24" font-weight="700">${el.dataset.stamp}</text></g>` : ""}
    <g fill="#fff" font-size="16"><text x="46" y="364">${kind}</text><text x="254" y="364" text-anchor="end">250 g</text><text x="46" y="388" font-size="12">Rostat i Da Nang</text></g>
    <path d="M0 330H300" stroke="#fff" stroke-opacity=".35"/>
    <rect width="300" height="430" fill="url(#${id}s)"/><rect width="300" height="430" fill="url(#${id}v)"/>
    <path d="M52 62Q70 210 48 398M250 62Q232 210 254 398" fill="none" stroke="#fff" stroke-opacity=".13" stroke-width="5"/>
    <path d="M100 66Q92 84 112 100M206 64Q214 86 192 104" fill="none" stroke="#000" stroke-opacity=".16" stroke-width="6" stroke-linecap="round"/>
    <g stroke="#000" stroke-opacity=".28">${[27, 32, 37, 42, 47, 52].map(y => `<path d="M20 ${y}Q150 ${y - 6} 280 ${y}"/>`).join("")}</g>
  </g>
  <g class="valve"><circle cx="150" cy="92" r="17" fill="#000" opacity=".3" transform="translate(2 3)"/><circle cx="150" cy="92" r="16" fill="url(#${id}d)"/><circle cx="150" cy="92" r="11" fill="none" stroke="#77756f" stroke-width="1.2"/><g fill="#33312e"><circle cx="150" cy="92" r="1.8"/><circle cx="145" cy="89" r="1.4"/><circle cx="155" cy="89" r="1.4"/><circle cx="145" cy="95" r="1.4"/><circle cx="155" cy="95" r="1.4"/></g></g>
  </svg>` + (el.closest(".seal") ? `<span class="gas" aria-hidden="true">${[0, 1, 2, 3, 4].map(n => `<i style="--i:${n}"></i>`).join("")}</span>` : "");
  const text = el.querySelector(".bag-name"), wide = text.getComputedTextLength();
  if (wide > 210) text.setAttribute("font-size", 52 * 210 / wide);
});
window.drawBags();
