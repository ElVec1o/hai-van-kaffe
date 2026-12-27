const show = (id, zone) => { document.getElementById(id).textContent = new Intl.DateTimeFormat("sv-SE", { hour: "2-digit", minute: "2-digit", timeZone: zone }).format(new Date()); };
const tick = () => { show("c1", "Asia/Ho_Chi_Minh"); show("c2", "Europe/Stockholm"); };
tick(); setInterval(tick, 10000);
