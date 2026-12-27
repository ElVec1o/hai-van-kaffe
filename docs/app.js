// Address that receives requests. While empty, the form copies the text instead of opening an email.
const CONTACT_EMAIL = "";
const BAG_PRICE = 139;

const T = {
  sv: {
    title: "Hải Vân Kaffe | Rostat i Da Nang, drucket i Sverige",
    home: "250 g", cafe: "1 kg", send: "Skriv mejlet", copy: "Kopiera förfrågan",
    total: n => `Ungefär ${n} kr inklusive moms, plus frakt`, quote: n => `${n} kg. Vi återkommer med pris.`,
    none: "Välj minst en påse.", subject: "Kaffeförfrågan", greet: "Hej! Jag är intresserad av:",
    whoHome: "Till: hemmet", whoCafe: "Till: kafé eller restaurang",
    copied: "Kopierat. Vår kontaktadress är inte klar än, så spara texten så länge.",
    failed: "Det gick inte att kopiera. Här är texten:", opened: "Ditt mejlprogram öppnas med förfrågan ifylld."
  },
  en: {
    title: "Hải Vân Kaffe | Roasted in Da Nang, poured in Sweden",
    home: "250 g", cafe: "1 kg", send: "Write the email", copy: "Copy request",
    total: n => `About ${n} kr including VAT, plus delivery`, quote: n => `${n} kg. We'll reply with a price.`,
    none: "Choose at least one bag.", subject: "Coffee request", greet: "Hi! I'm interested in:",
    whoHome: "For: home", whoCafe: "For: café or restaurant",
    copied: "Copied. Our contact address isn't ready yet, so keep the text for now.",
    failed: "Copying didn't work. Here is the text:", opened: "Your email app opens with the request filled in."
  }
};

const $ = id => document.getElementById(id);
const t = () => T[document.documentElement.lang];
const who = () => $("form").elements.who.value;
const qty = id => Math.min(500, Math.max(0, Math.floor(Number($(id).value) || 0)));

function render() {
  const s = t(), n = qty("q1") + qty("q2");
  document.title = s.title;
  document.querySelectorAll(".unit").forEach(u => (u.textContent = s[who()]));
  $("send").textContent = CONTACT_EMAIL ? s.send : s.copy;
  $("sum").textContent = !n ? s.none : who() === "home" ? s.total(n * BAG_PRICE) : s.quote(n);
  $("status").textContent = "";
}

$("lang").addEventListener("click", () => {
  const next = document.documentElement.lang === "sv" ? "en" : "sv";
  document.documentElement.lang = next;
  try { localStorage.setItem("lang", next); } catch {}
  render();
});
$("form").addEventListener("input", render);
$("form").addEventListener("submit", async e => {
  e.preventDefault();
  const s = t(), unit = s[who()];
  const lines = [["Phin", qty("q1")], ["Brygg", qty("q2")]].filter(l => l[1]).map(l => `${l[0]}: ${l[1]} × ${unit}`);
  if (!lines.length) { $("status").textContent = s.none; return; }
  const text = [s.greet, ...lines, who() === "home" ? s.whoHome : s.whoCafe].join("\n");
  if (CONTACT_EMAIL) {
    location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(s.subject)}&body=${encodeURIComponent(text)}`;
    $("status").textContent = s.opened;
    return;
  }
  try { await navigator.clipboard.writeText(text); $("status").textContent = s.copied; }
  catch { $("status").textContent = `${s.failed}\n${text}`; }
});
render();
