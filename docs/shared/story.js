// Tabbed story, shared by all designs. Colours come from each site's --c1..--c6 variables.
(() => {
  const both = (sv, en) => `<span lang="sv">${sv}</span><span lang="en">${en}</span>`;
  const svg = (body, name) => `<svg class="art art-${name}" viewBox="0 0 480 400" aria-hidden="true">${body}</svg>`;
  const facts = rows => `<dl class="facts">${rows.map(([a, b]) => `<div><dt>${both(...a)}</dt><dd>${both(...b)}</dd></div>`).join("")}</dl>`;
  const bean = (x, y, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><ellipse rx="17" ry="12" class="bean"/><path d="M-15 1C-6-7 5 8 15-1" class="crease"/></g>`;

  const ART = {
    land: svg(`<rect width="480" height="400" class="c1"/><circle class="c5 rise" cx="345" cy="120" r="42"/>
      <path class="c2" d="M0 205 70 150 130 185 215 105 290 172 350 135 430 190 480 160V400H0z"/><g class="mist m1"><ellipse cx="120" cy="205" rx="190" ry="20"/><ellipse cx="420" cy="190" rx="150" ry="15"/></g>
      <path class="c3" d="M0 262C80 205 150 215 230 250S400 215 480 235V400H0z"/><g class="mist m2"><ellipse cx="330" cy="262" rx="200" ry="17"/></g>
      <path class="c4" d="M0 318C120 262 250 262 480 310V400H0z"/>
      <g class="rows"><path d="M20 332C140 286 270 286 470 328"/><path d="M8 358C140 310 290 310 474 354"/><path d="M0 386C140 338 300 338 480 382"/></g>
      <g transform="translate(120 218)"><path class="c4" d="M-34 6 0-26 34 6z"/><path class="c5" d="M-24 6H24V28H-24z"/><path class="c4" d="M-6 12H6V28H-6zM-22 28h5v20h-5zM17 28h5v20h-5z"/></g>`, "land"),
    pick: svg(`<rect width="480" height="400" class="c1"/><g class="sway"><path d="M-10 120C120 110 260 150 500 96" class="twig"/>
      ${[[70, 112, -50], [70, 118, 130], [185, 126, -42], [185, 132, 138], [310, 128, -58], [310, 134, 122], [420, 112, -48], [420, 116, 132]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><path class="c6" d="M0 0C34-40 92-34 128 0 92 34 34 40 0 0z"/><path d="M6 0H112" class="vein"/></g>`).join("")}
      ${[[112, 138], [138, 146], [122, 164], [232, 152], [258, 146], [246, 172], [272, 168], [354, 138], [380, 134], [368, 158]].map(([x, y], i) => `<circle class="cherry" style="--i:${i}" cx="${x}" cy="${y}" r="15"/>`).join("")}</g>
      <path class="c4" d="M150 318H330L306 400H174z"/><path d="M158 340H322M165 362H315M171 384H309" class="weave"/><g class="heap">${[170, 196, 222, 248, 274, 300, 183, 209, 235, 261, 287].map((x, i) => `<circle cx="${x + 5}" cy="${i > 5 ? 294 : 312}" r="15"/>`).join("")}</g>
      <circle class="cherry-fall" cx="246" cy="185" r="13"/>`, "pick"),
    roast: svg(`<rect width="480" height="400" class="c1"/><path class="c4" d="M120 330H360L384 392H96z"/><circle class="c4" cx="240" cy="190" r="150"/><circle class="c2" cx="240" cy="190" r="122"/>
      <g class="drum">${[0, 40, 80, 120, 160, 200, 240, 280, 320].map((a, i) => { const q = a * Math.PI / 180, d = i % 2 ? 62 : 94; return bean(240 + d * Math.cos(q), 190 + d * Math.sin(q), 1.35, a * 1.7); }).join("")}${bean(240, 190, 1.35, 20)}</g>
      <g class="flames">${[180, 215, 250, 285].map((x, i) => `<path style="--i:${i}" d="M${x} 384C${x - 14} 364 ${x + 2} 356 ${x + 6} 336 ${x + 22} 356 ${x + 26} 370 ${x + 14} 384z"/>`).join("")}</g>`, "roast"),
    trip: svg(`<rect width="480" height="400" class="c1"/><path class="c3" d="M-10 400V300C40 250 90 262 130 300S210 330 240 400z"/><path class="c4" d="M270 400 310 330 345 352 392 290 440 330 490 300V400z"/>
      <path id="r" d="M92 268C140 60 330 40 392 262" class="route"/><circle class="c5" cx="92" cy="272" r="13"/><circle class="c5" cx="392" cy="268" r="13"/>
      <g class="plane"><path class="c4" d="M-24-5 6-6 -8-26H2L20-6 32-5Q40 0 32 5L20 6 2 26H-8L6 6-24 5-32 14H-38L-34 0-38-14H-32z"/></g>
      <text x="92" y="318" text-anchor="middle">Đà Nẵng</text><text x="392" y="318" text-anchor="middle" class="on-dark">Sverige</text>`, "trip"),
    brew: svg(`<rect width="480" height="400" class="c1"/><g class="steam"><path d="M205 60C190 40 220 28 205 8"/><path d="M240 60C225 40 255 28 240 8"/><path d="M275 60C260 40 290 28 275 8"/></g>
      <path class="c2" d="M178 74H302V84H178zM184 84H296L288 158H192z"/><path class="c4" d="M150 158H330V170H150z"/><g class="drop"><circle style="--i:0" cx="240" cy="180" r="5"/><circle style="--i:1" cx="240" cy="180" r="5"/></g>
      <clipPath id="g"><path d="M168 176H312L298 372H182z"/></clipPath><g clip-path="url(#g)"><path class="milk" d="M150 326H330V380H150z"/><rect class="fill" x="150" y="236" width="180" height="92"/></g>
      <path class="glass" d="M168 172 182 372H298L312 172"/>`, "brew"),
    ask: svg(`<rect width="480" height="400" class="c1"/><g class="sway"><path class="c4" d="M140 60H340L352 366H128z"/><path class="c5" d="M138 104H342L345 176H135z"/><path class="c3" d="M129 340 190 268 226 304 276 238 351 340V366H128z"/></g><g class="beans">${bean(70, 350, 1.5, 20)}${bean(414, 344, 1.5, -30)}${bean(92, 376, 1.5, -10)}${bean(384, 374, 1.5, 40)}</g>`, "ask")
  };

  // Designs with <body data-photos> show photos in place of these drawings.
  const PHOTOS = {
    land: ["bana", "Stenhanden vid Bà Nà, i bergen väster om Da Nang", "The stone hand at Bà Nà, in the mountains west of Da Nang"],
    pick: ["cherries", "Kaffebär. Genrebild", "Coffee cherries. Stock photo"],
    roast: ["roaster", "Bönor på väg att svalna. Genrebild", "Beans cooling after the roast. Stock photo"],
    brew: ["coffee", "Kokoskaffe och saltkaffe i Hanoi", "Coconut coffee and salt coffee in Hanoi"],
    ask: ["beans", "Mörkrostade bönor. Genrebild", "Dark roasted beans. Stock photo"]
  };
  const picture = id => {
    const p = "photos" in document.body.dataset && PHOTOS[id];
    return p ? `<figure class="photo"><img src="../photos/${p[0]}.webp" alt="" loading="lazy"><figcaption>${both(p[1], p[2])}</figcaption></figure>` : ART[id];
  };

  const recipe = (name, how) => `<div class="recipe"><h4>${name}</h4><p>${both(...how)}</p></div>`;
  const faq = (q, a) => `<details><summary>${both(...q)}</summary><p>${both(...a)}</p></details>`;
  const TABS = [
    ["land", ["Höglandet", "The highlands"], ["Upp ur kustvärmen", "Up out of the coastal heat"], `
      <p>${both("Väster om Da Nang tar slätten snabbt slut. Vägen följer floderna in i Trường Sơn, bergskedjan längs gränsen mot Laos, och luften blir svalare för varje kurva.", "West of Da Nang the plain soon ends. The road follows the rivers into Trường Sơn, the mountain range along the border with Laos, and the air cools with every bend.")}</p>
      <p>${both("Där uppe ligger dimman kvar i dalarna tills solen når över åsen. Kaffet växer på sluttningarna, i rader som följer bergets form.", "Up there, mist sits in the valleys until the sun clears the ridge. The coffee grows on the slopes, in rows that follow the shape of the mountain.")}</p>
      ${facts([[["Bergskedja", "Range"], ["Trường Sơn", "Trường Sơn"]], [["Närmaste stad", "Nearest city"], ["Da Nang", "Da Nang"]], [["By och höjd", "Village and altitude"], ["Anges för varje parti", "Given for each batch"]]])}`],
    ["pick", ["Skörden", "The harvest"], ["Bären mognar inte samtidigt", "The cherries don't ripen together"], `
      <p>${both("Kaffebönan är kärnan i ett bär. Bäret går från grönt till gult till rött, och på samma gren sitter alla färgerna sida vid sida. Den som bara vill ha mogna bär måste plocka för hand och komma tillbaka flera gånger.", "A coffee bean is the seed of a cherry. The cherry turns from green to yellow to red, and one branch carries every colour at once. To get only ripe ones you pick by hand, and come back several times.")}</p>
      <p>${both("Sedan tas fruktköttet bort och bönorna torkas innan de skalas och skickas ner till staden.", "Then the fruit comes off, and the beans are dried before they are hulled and sent down to the city.")}</p>
      ${facts([[["Skördetid", "Harvest"], ["Runt årsskiftet", "Around the turn of the year"]], [["Bär till 1 kg råkaffe", "Cherries for 1 kg of green coffee"], ["Ungefär 5–6 kg", "About 5–6 kg"]], [["Färg vid plockning", "Colour when picked"], ["Rött", "Red"]]])}`],
    ["roast", ["Rostningen", "The roast"], ["En kvart avgör smaken", "Fifteen minutes decide the taste"], `
      <p>${both("I Da Nang hälls de gröna bönorna i en het trumma. De gulnar, doftar bröd och blir bruna. Sedan hörs ett knaster, ungefär som popcorn. Det kallas första knäcken.", "In Da Nang the green beans go into a hot drum. They turn yellow, smell of bread, and brown. Then comes a crackle, a bit like popcorn. Roasters call it first crack.")}</p>
      <p>${both("Brygg tas ut en stund efter knäcken, medan syran finns kvar. Phin får gå längre, tills smaken drar åt mörk choklad och klarar både is och söt mjölk.", "Brygg comes out a little after the crack, while some acidity is left. Phin stays in longer, until it tastes closer to dark chocolate and can stand up to ice and sweet milk.")}</p>
      ${facts([[["Brygg", "Brygg"], ["Mellanrost", "Medium"]], [["Phin", "Phin"], ["Mörkrost", "Dark"]], [["Förslutning", "Sealed"], ["Direkt, i påse med ventil", "Straight away, in a valve bag"]], [["På påsen", "On the bag"], ["Rostdatum", "Roast date"]]])}`],
    ["trip", ["Resan hit", "The trip here"], ["Med flyg, i små partier", "By air, in small batches"], `
      <p>${both("Färdigrostat kaffe tappar arom för varje vecka. Därför flyger vi hem små partier i stället för att skicka dem med båt i ungefär sju veckor.", "Roasted coffee loses aroma every week. So we fly small batches home instead of sending them by sea for about seven weeks.")}</p>
      <p>${both("Påsens envägsventil släpper ut koldioxiden från rostningen. Kaffet kan därför förslutas och skickas direkt, utan att först vila i Da Nang.", "The bag's one-way valve lets out the carbon dioxide from roasting. So the coffee can be sealed and shipped straight away, without resting in Da Nang first.")}</p>
      <p>${both("Varje parti ska testas på labb och kunna spåras till marken där det odlades innan vi säljer det.", "Every batch is to be lab-tested, and traceable to the land it was grown on, before we sell it.")}</p>
      ${facts([[["Odlas", "Grown"], ["Höglandet kring Da Nang", "Highlands around Da Nang"]], [["Rostas", "Roasted"], ["Da Nang", "Da Nang"]], [["Säljs", "Sold"], ["Sverige, från 2027", "Sweden, from 2027"]]])}`],
    ["brew", ["Bryggningen", "Brewing"], ["Tre sätt att dricka det", "Three ways to drink it"], `
      ${recipe("Cà phê sữa đá", ["2 msk kondenserad mjölk i ett glas. 20 g Phin i filtret, blöt med 30 ml hett vatten, vänta 30 sekunder, fyll på 90 ml. Rör om efter fem minuter och häll över is.", "2 tbsp condensed milk in a glass. 20 g of Phin in the filter, wet with 30 ml hot water, wait 30 seconds, add 90 ml. After five minutes, stir and pour over ice."])}
      ${recipe("Cà phê muối", ["Saltkaffe från Huế, norr om Da Nang. Vispa 3 msk grädde med en nypa salt tills den är tjock men rinner. Lägg den ovanpå starkt kaffe med kondenserad mjölk.", "Salt coffee from Huế, north of Da Nang. Whisk 3 tbsp cream with a pinch of salt until thick but still pourable. Spoon it over strong coffee with condensed milk."])}
      ${recipe(both("Vanlig brygg", "Everyday filter"), ["60 g Brygg till en liter vatten. Mal medelgrovt och drick det svart först, så känner du skillnaden.", "60 g of Brygg to one litre of water. Grind it medium, and drink it black first to taste the difference."])}`],
    ["ask", ["Bra att veta", "Good to know"], ["Frågor vi brukar tänka på", "Questions you might have"], `
      ${faq(["Måste jag ha ett phinfilter?", "Do I need a phin filter?"], ["Nej. Phin fungerar också bra i mokabryggare eller presskanna. Brygg är gjort för en vanlig kaffebryggare.", "No. Phin also works well in a moka pot or French press. Brygg is made for an ordinary filter machine."])}
      ${faq(["Hur starkt är robusta?", "How strong is robusta?"], ["Robusta har ungefär dubbelt så mycket koffein som arabica. Börja med en liten kopp.", "Robusta has about twice the caffeine of arabica. Start with a small cup."])}
      ${faq(["Vad är den lilla knappen på påsen?", "What is the small button on the bag?"], ["En envägsventil. Den släpper ut gasen som nyrostat kaffe avger och hindrar luft från att komma in. Kläm inte på påsen för att lukta: då trycker du bara ut aromen.", "A one-way valve. It lets out the gas that fresh coffee gives off and stops air coming in. Don't squeeze the bag to smell it: that only pushes the aroma out."])}
      ${faq(["Hur förvarar jag kaffet?", "How do I store it?"], ["Tätt, mörkt och i rumstemperatur. Mal precis före bryggning om du kan.", "Airtight, dark and at room temperature. Grind just before brewing if you can."])}
      ${faq(["När kan jag köpa?", "When can I buy it?"], ["Under 2027. Skicka en förfrågan redan nu, den är inte bindande.", "During 2027. Send a request now if you like; it isn't binding."])}
      ${faq(["Säljer ni till kaféer?", "Do you sell to cafés?"], ["Ja, i kilopåsar och med eget pris. Välj kafé i förfrågan nedan.", "Yes, in 1 kg bags with their own price. Choose café in the request below."])}`]
  ];
  TABS[5][2] = ["Frågor och svar", "Questions and answers"];

  const root = document.getElementById("story");
  const box = document.createElement("div");
  box.className = "storybox";
  box.innerHTML = `<div class="tabs" role="tablist">${TABS.map(([id, t]) => `<button type="button" role="tab" id="t-${id}" aria-controls="p-${id}">${both(...t)}</button>`).join("")}</div>` +
    TABS.map(([id, , h, body]) => `<div class="panel" role="tabpanel" id="p-${id}" aria-labelledby="t-${id}" tabindex="0">${picture(id)}<div class="words"><h3>${both(...h)}</h3>${body}</div></div>`).join("");
  root.append(box);

  const tabs = [...box.querySelectorAll("[role=tab]")];
  const select = (i, focus) => {
    tabs.forEach((t, n) => {
      t.setAttribute("aria-selected", n === i);
      t.tabIndex = n === i ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = n !== i;
    });
    if (focus) tabs[i].focus({ preventScroll: true });
    const list = tabs[i].parentElement;                 // keep the chosen tab in view when tabs scroll sideways
    list.scrollLeft = tabs[i].offsetLeft - (list.clientWidth - tabs[i].offsetWidth) / 2;
  };
  tabs.forEach((t, i) => t.addEventListener("click", () => select(i)));
  box.firstChild.addEventListener("keydown", e => {
    const now = tabs.indexOf(document.activeElement), n = tabs.length;
    const to = { ArrowRight: now + 1, ArrowDown: now + 1, ArrowLeft: now - 1, ArrowUp: now - 1, Home: 0, End: n - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault(); select((to + n) % n, true);
  });
  select(0);
})();
