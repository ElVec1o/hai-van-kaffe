// Comparison bar: try a name, jump between designs. Remove this script once both are picked.
if (window === window.top) {
  const sites = [["hai-van", "Hải Vân"], ["fika-da", "Fika Đá"], ["rang", "Rang"], ["song-han", "Sông Hàn"]];
  const bar = document.createElement("div");
  bar.className = "design-bar";
  bar.innerHTML = `<style>
  .design-bar{position:fixed;z-index:50;left:50%;bottom:12px;transform:translateX(-50%);display:flex;align-items:center;gap:6px;background:#111;color:#fff;border-radius:12px;padding:5px;font:600 14px/1 BVP,system-ui,sans-serif;white-space:nowrap;box-shadow:0 0 0 1px #fff6}
  .design-bar div{display:flex;align-items:center}
  .design-bar a{color:#fff;text-decoration:none;padding:11px;border-radius:7px}.design-bar a:hover,.design-bar button:hover{background:#444}
  .design-bar a[aria-current]{background:#fff;color:#111}
  .design-bar label{padding:0 8px 0 9px}
  .design-bar select{font:600 16px/1 BVP,system-ui,sans-serif;color:#111;background:#ffd84d;border:0;border-radius:7px;padding:8px;height:38px;width:178px;cursor:pointer}
  .design-bar button{font:600 14px/1 BVP,system-ui,sans-serif;color:#fff;background:none;border:0;border-radius:7px;height:38px;padding:0 11px;cursor:pointer}
  .design-bar :focus-visible{outline:3px solid #fff;outline-offset:2px}
  body{padding-bottom:66px}
  @media(max-width:760px){.design-bar{flex-direction:column;gap:3px;font-size:13px}.design-bar a{padding:10px 8px}body{padding-bottom:112px}}</style>` +
    `<div><label for="pick-name">Name</label><select id="pick-name"><option value="">${Names.own} (own)</option>${Names.list.map((n, i) => `<option value="${n.id}">${i + 1}. ${n.name}</option>`).join("")}</select><button type="button">Next</button></div>` +
    `<div><a href="../#designs">All</a>${sites.map(([d, n]) => `<a href="../${d}/"${location.pathname.includes(`/${d}/`) ? ' aria-current="page"' : ""}>${n}</a>`).join("")}</div>`;
  document.body.append(bar);
  const select = bar.querySelector("select");
  Names.onChange(n => { select.value = n ? n.id : ""; });
  select.addEventListener("change", () => Names.set(select.value));
  bar.querySelector("button").addEventListener("click", () => {
    const i = Names.list.indexOf(Names.current);
    Names.set(Names.list[(i + 1) % Names.list.length].id);
  });
}
