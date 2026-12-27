// Draws the coffee bag, with its one-way valve, into every <div data-bag="Phin">.
document.querySelectorAll("[data-bag]").forEach((el, i) => {
  const name = el.dataset.bag, dark = name === "Phin", id = `bag${i}`;
  const base = dark ? "#1d1a1c" : "#e9e2d2", ink = dark ? "#fff" : "#1b2a28", band = dark ? "#c8372d" : "#1f5a52";
  const kind = dark ? "Robusta" : "Arabica", brand = el.dataset.brand;
  el.innerHTML = `<svg viewBox="0 0 300 430" role="img" aria-label="${name}, ${kind}, 250 g">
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
    <image href="../photos/mountains-s.webp" x="0" y="196" width="300" height="311" preserveAspectRatio="xMidYMin slice"/>
    <rect y="330" width="300" height="100" fill="${band}"/>
    <g fill="${ink}" text-anchor="middle"><text x="150" y="166" font-size="56" font-weight="700">${name}</text><text x="150" y="190" font-size="14">${brand}</text></g>
    <g fill="#fff" font-size="16"><text x="46" y="364">${kind}</text><text x="254" y="364" text-anchor="end">250 g</text><text x="46" y="388" font-size="12">Rostat i Da Nang</text></g>
    <path d="M0 330H300" stroke="#fff" stroke-opacity=".35"/>
    <rect width="300" height="430" fill="url(#${id}s)"/><rect width="300" height="430" fill="url(#${id}v)"/>
    <path d="M52 62Q70 210 48 398M250 62Q232 210 254 398" fill="none" stroke="#fff" stroke-opacity=".13" stroke-width="5"/>
    <path d="M100 66Q92 84 112 100M206 64Q214 86 192 104" fill="none" stroke="#000" stroke-opacity=".16" stroke-width="6" stroke-linecap="round"/>
    <g stroke="#000" stroke-opacity=".28">${[27, 32, 37, 42, 47, 52].map(y => `<path d="M20 ${y}Q150 ${y - 6} 280 ${y}"/>`).join("")}</g>
  </g>
  <g class="valve"><circle cx="150" cy="92" r="17" fill="#000" opacity=".3" transform="translate(2 3)"/><circle cx="150" cy="92" r="16" fill="url(#${id}d)"/><circle cx="150" cy="92" r="11" fill="none" stroke="#77756f" stroke-width="1.2"/><g fill="#33312e"><circle cx="150" cy="92" r="1.8"/><circle cx="145" cy="89" r="1.4"/><circle cx="155" cy="89" r="1.4"/><circle cx="145" cy="95" r="1.4"/><circle cx="155" cy="95" r="1.4"/></g></g>
  </svg>` + (el.closest(".seal") ? `<span class="gas" aria-hidden="true">${[0, 1, 2, 3, 4].map(n => `<i style="--i:${n}"></i>`).join("")}</span>` : "");
});
