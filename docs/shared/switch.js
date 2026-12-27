// Comparison bar for choosing a design. Remove this script once one is picked.
if (window === window.top) {
  const sites = [["hai-van", "Hải Vân"], ["fika-da", "Fika Đá"], ["rang", "Rang"], ["song-han", "Sông Hàn"]];
  const bar = document.createElement("div");
  bar.className = "design-bar";
  bar.innerHTML = `<style>
  .design-bar{position:fixed;z-index:50;left:50%;bottom:12px;transform:translateX(-50%);display:flex;background:#111;border-radius:10px;padding:4px;font:600 14px/1 BVP,system-ui,sans-serif;white-space:nowrap;box-shadow:0 0 0 1px #fff6}
  .design-bar a{color:#fff;text-decoration:none;padding:10px 11px;border-radius:7px}.design-bar a:hover{background:#444}
  .design-bar a[aria-current]{background:#fff;color:#111}
  body{padding-bottom:64px}@media(max-width:480px){.design-bar{font-size:13px}.design-bar a{padding:10px 8px}}</style>` +
    `<a href="../#designs">All</a>` + sites.map(([d, n]) => `<a href="../${d}/"${location.pathname.includes(`/${d}/`) ? ' aria-current="page"' : ""}>${n}</a>`).join("");
  document.body.append(bar);
}
