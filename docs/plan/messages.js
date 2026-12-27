// Draft messages shown on the project page. Nothing is sent from here.
{
const MAILS = [
["Roastery", "English", "Roasted coffee for Sweden: price and farm data", `Hello,

I am planning to sell coffee roasted in Da Nang in Sweden. I would like to start with one batch of 200 kg of whole beans: 100 kg dark-roasted robusta and 100 kg medium-roasted arabica, grown in the highlands around Da Nang.

Could you send me:

1. Your export price per kg for each coffee at 100, 200 and 400 kg, packed in 250 g and 1 kg bags with a one-way valve
2. Minimum order, payment terms and time from order to roast
3. For each lot: coordinates of the farm plots, harvest dates and quantities, and documents showing that the coffee was legally produced on land not deforested after 31 December 2020. The EU requires this, so I cannot order without it
4. Village and altitude for each coffee
5. Whether you can provide proof of Vietnamese origin for the EU–Vietnam trade agreement, and whether you have exported to the EU before
6. Any recent lab report for ochratoxin A
7. Whether you can seal the bags on roast day and hand them over within 2 days
8. The price of 5–10 kg of samples sent to Stockholm

If this works well, I would like to discuss selling your coffee exclusively in Sweden for the first 12 months.

Kind regards,
[Your name]
[Company, phone]`],
["Roastery", "Tiếng Việt", "Cà phê rang xuất khẩu sang Thụy Điển: báo giá và thông tin vùng trồng", `Kính gửi Quý công ty,

Tôi dự định bán cà phê rang tại Đà Nẵng ở thị trường Thụy Điển. Tôi muốn bắt đầu với một lô 200 kg cà phê nguyên hạt: 100 kg robusta rang đậm và 100 kg arabica rang vừa, trồng ở vùng cao quanh Đà Nẵng.

Xin Quý công ty gửi giúp tôi:

1. Giá xuất khẩu mỗi kg của từng loại cho 100, 200 và 400 kg, đóng túi 250 g và 1 kg có van một chiều
2. Số lượng đặt tối thiểu, điều kiện thanh toán và thời gian từ khi đặt hàng đến khi rang
3. Với mỗi lô: tọa độ các thửa đất trồng, ngày và sản lượng thu hoạch, giấy tờ chứng minh cà phê được sản xuất hợp pháp trên đất không bị phá rừng sau ngày 31/12/2020. EU bắt buộc có thông tin này, nên nếu thiếu tôi không thể đặt hàng
4. Tên làng và độ cao của từng loại cà phê
5. Quý công ty có thể cung cấp chứng từ xuất xứ Việt Nam theo Hiệp định EVFTA không, và đã từng xuất khẩu sang EU chưa
6. Kết quả kiểm nghiệm ochratoxin A gần đây, nếu có
7. Quý công ty có thể đóng túi ngay trong ngày rang và giao hàng trong vòng 2 ngày không
8. Giá 5–10 kg hàng mẫu gửi đến Stockholm

Nếu hợp tác tốt, tôi muốn trao đổi về việc bán độc quyền cà phê của Quý công ty tại Thụy Điển trong 12 tháng đầu.

Trân trọng,
[Họ tên]
[Công ty, điện thoại]`],
["Freight company", "English", "Quote request: roasted coffee, Da Nang to Stockholm by air", `Hello,

Please quote door to door for roasted coffee from Da Nang, Vietnam to Stockholm, Sweden.

Goods: roasted coffee beans in sealed retail bags, HS 0901 21. Not dangerous goods, no temperature control
Sizes, please quote all three:
- 120 kg gross, about 0.5 m³
- 240 kg gross, about 1 m³
- 480 kg gross, about 2 m³
Pickup: roastery in Da Nang [address]
Delivery: [address], Stockholm
First shipment: [month]. Then about every [6–8] weeks

Please list these separately:
1. Pickup and export documents in Vietnam
2. Air freight per kg, including fuel and security, and the volume rule you use
3. Terminal handling at Arlanda
4. Swedish customs clearance, with my own company as importer
5. Delivery in Stockholm

Please also tell me the transit time, how long the price is valid, and whether leaving from Ho Chi Minh City would be cheaper than from Da Nang.

As a comparison, what would 1 m³ cost in a shared sea container, with the same charges listed?

Kind regards,
[Your name]
[Company, phone]`],
["Cafés and restaurants", "Svenska", "Får vi bjuda på en provsmakning av kaffe från Da Nang?", `Hej!

Jag planerar att ta hem kaffe som odlas i höglandet kring Da Nang och rostas i staden. Det finns två sorter: en mörkrostad robusta för phin och cà phê sữa đá, och en mellanrostad arabica för vanlig bryggare.

Innan jag beställer det första partiet vill jag veta vad ni som serverar kaffe varje dag tycker. Får jag komma förbi med prover i [vecka]? Det tar en kvart och kostar ingenting.

Jag är särskilt nyfiken på:
- vilket kaffe ni använder i dag och vad ni saknar
- hur många kilo ni gör av med per månad
- om omkring 320 kr per kilo exklusive moms är rimligt för er

Det är inget köp och inget ni binder er till.

Vänliga hälsningar,
[Ditt namn]
[Telefon]`]
];
const el = id => document.getElementById(id), list = el("mailtabs");
let now = 0;
list.innerHTML = MAILS.map(([to, lang], i) => `<button type="button" role="tab" id="mail${i}" aria-controls="sheet">${to}<small>${lang}</small></button>`).join("");
const tabs = [...list.children];
const show = i => {
  now = i;
  tabs.forEach((t, n) => { t.setAttribute("aria-selected", n === i); t.tabIndex = n === i ? 0 : -1; });
  el("sheet").setAttribute("aria-labelledby", `mail${i}`);
  el("subject").textContent = MAILS[i][2]; el("body").textContent = MAILS[i][3]; el("copied").textContent = "";
  el("sheet").lang = { English: "en", Svenska: "sv", "Tiếng Việt": "vi" }[MAILS[i][1]];
};
tabs.forEach((t, i) => t.addEventListener("click", () => show(i)));
list.addEventListener("keydown", e => {
  const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
  if (!step) return;
  e.preventDefault(); show((now + step + tabs.length) % tabs.length); tabs[now].focus();
});
el("copy").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(`${MAILS[now][2]}\n\n${MAILS[now][3]}`); el("copied").textContent = "Copied"; }
  catch { getSelection().selectAllChildren(el("body")); el("copied").textContent = "Press Cmd+C or Ctrl+C to copy the selected text"; }
});
show(0);
}
