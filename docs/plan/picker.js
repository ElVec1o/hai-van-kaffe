// Name buttons on the plan page. The first pick swaps the screenshots for live previews.
{
const box = document.getElementById("names"), about = document.getElementById("about-name"), views = [...document.querySelectorAll(".view")];
box.innerHTML = `<button type="button" data-id="">Their own names</button>` + Names.list.map((n, i) => `<button type="button" data-id="${n.id}">${i + 1}. ${n.name}</button>`).join("");
box.addEventListener("click", e => { const b = e.target.closest("button"); if (b) Names.set(b.dataset.id); });
const scale = () => views.forEach(v => { const f = v.querySelector("iframe"); if (f) f.style.transform = `scale(${v.clientWidth / 1280})`; });
addEventListener("resize", scale);
Names.onChange(n => {
  box.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.id === (n ? n.id : "")));
  about.textContent = n ? n.en : "Each design is showing the name it was made for.";
  if (!n || views[0].querySelector("iframe")) return;
  views.forEach(v => {
    const f = document.createElement("iframe");
    f.title = ""; f.tabIndex = -1; f.setAttribute("aria-hidden", "true");
    f.onload = () => f.classList.add("on");
    f.src = v.parentElement.getAttribute("href");
    v.append(f);
  });
  scale();
});
}
