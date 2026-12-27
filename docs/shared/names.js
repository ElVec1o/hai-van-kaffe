// Lets you try nine names on every design. Pick in the bar, press 1-9 (0 = the design's own name), or open ?name=phin-fika.
// Fills [data-name] with the name, [data-about] with its story and [data-why] with a heading; redraws the bags.
(() => {
  const LIST = [
    ["Phin Fika", "Ett phin är det lilla vietnamesiska kaffefiltret. Det låter som fin, så det här är helt enkelt en fin fika.", "A phin is the small Vietnamese coffee filter. It sounds like fin, Swedish for nice, so this is simply a nice coffee break."],
    ["Bergsrost", "Kaffe från bergen, rostat i staden nedanför.", "Swedish for “mountain roast”: coffee from the mountains, roasted in the city below."],
    ["Cloud Pass", "Efter Hải Vân, bergspasset norr om Da Nang där vägen klättrar rakt upp i molnen.", "After Hải Vân, the mountain pass north of Da Nang where the road climbs straight into the clouds."],
    ["Second Crack", "När bönor rostas mörkt knastrar de en andra gång. Rostare kallar det second crack.", "When beans are roasted dark they crackle a second time. Roasters call it second crack."],
    ["Mist Line", "Gränsen på bergssidan där dimman tar vid.", "The line on the mountainside where the mist begins."],
    ["Cloud Roast", "Molnen över höglandet och rostningen i Da Nang, i samma namn.", "The clouds over the highlands and the roast in Da Nang, in one name."],
    ["Dimrost", "Dimma och rost i ett ord: morgnarna i höglandet och trumman i Da Nang.", "Dimma is Swedish for mist, rost for roast: mornings in the highlands and the drum in Da Nang."],
    ["Phinrost", "Phin är det vietnamesiska kaffefiltret. Säg namnet högt, så hör du en fin rost.", "A phin is the Vietnamese coffee filter. Say the name aloud in Swedish and you hear “fine roast”."],
    ["Phinemang", "Finemang, fast med phin, det vietnamesiska kaffefiltret. Betyder ungefär: precis som det ska vara.", "From finemang, old-school Swedish for “splendid”, plus phin, the Vietnamese coffee filter."]
  ].map(([name, sv, en]) => ({ id: name.toLowerCase().replace(/ /g, "-"), name, sv, en }));
  const KEY = "brand-name", framed = window !== window.top, listeners = [];
  const find = id => LIST.find(n => n.id === id) || null;
  const own = document.body.dataset.own;                          // the design's own name; missing on the plan page
  const titles = { sv: document.body.dataset.sv, en: document.body.dataset.en };
  const original = new Map([...document.querySelectorAll("[data-name],[data-about],[data-why]")].map(e => [e, e.innerHTML]));
  const both = (sv, en) => `<span lang="sv">${sv}</span><span lang="en">${en}</span>`;
  const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  let current = null;
  if (framed) document.documentElement.style.scrollbarWidth = "none";   // clean previews on the plan page

  function fit() {                                                // shrink oversized names to one line
    document.querySelectorAll("[data-fit]").forEach(e => {
      e.style.fontSize = "";
      const box = getComputedStyle(e.parentElement), room = e.parentElement.clientWidth - parseFloat(box.paddingLeft) - parseFloat(box.paddingRight);
      const size = parseFloat(getComputedStyle(e).fontSize);
      if (e.offsetWidth > room) e.style.fontSize = `${size * room / e.offsetWidth * 0.985}px`;
    });
  }
  function apply(id) {
    current = find(id);
    for (const [e, html] of original) {
      if (!current) e.innerHTML = html;
      else if ("name" in e.dataset) e.textContent = current.name;
      else if ("about" in e.dataset) e.innerHTML = both(current.sv, current.en);
      else e.innerHTML = both(`Varför ${current.name}?`, `Why ${current.name}?`);
    }
    if (own) {
      for (const l of ["sv", "en"]) document.body.dataset[l] = current ? titles[l].replace(own, current.name) : titles[l];
      document.title = document.body.dataset[document.documentElement.lang];
    }
    if (window.drawBags) window.drawBags(current && current.name);
    fit();
    listeners.forEach(f => f(current));
  }
  function set(id) {
    const n = find(id);
    try { n ? localStorage.setItem(KEY, n.id) : localStorage.removeItem(KEY); } catch {}
    if (!framed) {
      const u = new URL(location.href);
      n ? u.searchParams.set("name", n.id) : u.searchParams.delete("name");
      try { history.replaceState(null, "", u); } catch {}
    }
    apply(id);
  }
  window.Names = { list: LIST, own, set, get current() { return current; }, onChange(f) { listeners.push(f); f(current); } };

  const asked = new URLSearchParams(location.search).get("name");
  if (find(asked)) set(asked); else apply(read());
  addEventListener("storage", e => { if (e.key === KEY || e.key === null) apply(read()); });
  addEventListener("resize", fit);
  document.fonts.ready.then(() => { fit(); if (window.drawBags) window.drawBags(current && current.name); });
  addEventListener("keydown", e => {
    if (e.metaKey || e.ctrlKey || e.altKey || !/^[0-9]$/.test(e.key) || e.target.closest("input,select,textarea,[contenteditable]")) return;
    set(e.key === "0" ? null : LIST[e.key - 1].id);
  });
})();
