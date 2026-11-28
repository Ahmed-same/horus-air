const $ = s => document.querySelector(s);
const egp = n => n.toLocaleString("en-EG") + " EGP";
const LS_KEY = "horusair_bookings";

// ---------- selects ----------
const fromSel = $("#fromSel"), toSel = $("#toSel");
AIRPORTS.forEach(a => {
  fromSel.add(new Option(`${a.city} (${a.code}) — ${a.country}`, a.code));
  toSel.add(new Option(`${a.city} (${a.code}) — ${a.country}`, a.code));
});
fromSel.value = "CAI"; toSel.value = "DXB";

// min date = today
const dateInput = $("#dateInput");
const today = new Date();
dateInput.min = today.toISOString().split("T")[0];
dateInput.value = dateInput.min;

$("#swapBtn").addEventListener("click", () => {
  const a = fromSel.value; fromSel.value = toSel.value; toSel.value = a;
});

// ---------- helpers ----------
const fmtTime = mins => {
  const h = Math.floor(mins / 60) % 24, m = mins % 60;
  return String(h).padStart(2,"0") + ":" + String(m).padStart(2,"0");
};
const fmtDur = mins => Math.floor(mins/60) + "h " + String(mins%60).padStart(2,"0") + "m";
const airport = code => AIRPORTS.find(a => a.code === code);

function generateFlights(from, to) {
  const key = from + "-" + to;
  const route = ROUTES[key];
  if (!route) return null;
  const [dur, base] = route;
  const slots = [
    { dep: 7*60+10,  label:"Morning",   mult: 1.00 },
    { dep: 13*60+25, label:"Afternoon", mult: 1.12 },
    { dep: 21*60+45, label:"Evening",   mult: 0.93 }
  ];
  // deterministic flight numbers from route codes
  const seed = from.charCodeAt(0) + to.charCodeAt(1) * 7;
  return slots.map((s, i) => ({
    num: "HR" + (100 + seed % 600 + i),
    dep: s.dep, arr: s.dep + dur, dur,
    price: Math.round(base * s.mult / 10) * 10,
    label: s.label,
    aircraft: FLEET[i % FLEET.length].type
  }));
}

// ---------- search ----------
let currentResults = null;
$("#searchForm").addEventListener("submit", e => {
  e.preventDefault();
  const from = fromSel.value, to = toSel.value;
  const err = $("#searchErr");
  err.hidden = true;
  if (from === to) { err.textContent = "Origin and destination must be different."; err.hidden = false; return; }
  const flights = generateFlights(from, to);
  if (!flights) { err.textContent = "We don't fly that route yet — try another destination."; err.hidden = false; return; }
  const pax = +$("#paxSel").value;
  const date = dateInput.value;
  currentResults = { from, to, date, pax, flights };

  $("#resultsTitle").textContent =
    `${airport(from).city} → ${airport(to).city} · ${new Date(date + "T00:00:00").toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"})} · ${pax} passenger${pax>1?"s":""}`;
  $("#flightList").innerHTML = flights.map((f, i) => `
    <div class="flight-card">
      <div><div class="fnum">${f.num}</div><div class="dur">${f.aircraft}</div></div>
      <div class="times">
        <div><div>${fmtTime(f.dep)}</div><div class="dur">${from}</div></div>
        <div class="route-line"></div>
        <div><div>${fmtTime(f.arr)}</div><div class="dur">${to}</div></div>
      </div>
      <div class="fprice"><strong>${egp(f.price * pax)}</strong><span>${f.label} · ${fmtDur(f.dur)} · direct</span></div>
      <button class="book-btn" data-i="${i}">Book</button>
    </div>`).join("");
  const res = $("#results");
  res.hidden = false;
  res.scrollIntoView({ behavior: "smooth", block: "start" });
});

$("#flightList").addEventListener("click", e => {
  const b = e.target.closest(".book-btn");
  if (!b) return;
  openBooking(currentResults, +b.dataset.i);
});

// ---------- booking ----------
let pending = null;
function openBooking(res, i) {
  const f = res.flights[i];
  pending = { res, flight: f };
  $("#flightSum").textContent = `${f.num} · ${airport(res.from).city} → ${airport(res.to).city} · ${res.date} · departs ${fmtTime(f.dep)}`;
  $("#bkPaxLabel").textContent = `Total for ${res.pax} passenger${res.pax>1?"s":""}`;
  $("#bkTotal").textContent = egp(f.price * res.pax);
  $("#bookStep").hidden = false; $("#doneStep").hidden = true;
  $("#bookModal").hidden = false;
}

$("#bookForm").addEventListener("submit", e => {
  e.preventDefault();
  const ref = "HR-" + Array.from({length:6}, () => "ABCDEFGHJKMNPQRSTUVWXYZ23456789"[Math.floor(Math.random()*31)]).join("");
  const booking = {
    ref, name: $("#bkName").value.trim(),
    from: pending.res.from, to: pending.res.to,
    date: pending.res.date, flight: pending.flight.num,
    dep: fmtTime(pending.flight.dep), pax: pending.res.pax,
    total: pending.flight.price * pending.res.pax
  };
  const all = loadBookings(); all.push(booking);
  localStorage.setItem(LS_KEY, JSON.stringify(all));
  $("#doneSub").textContent = `${airport(booking.from).city} → ${airport(booking.to).city}, ${booking.date} at ${booking.dep}, flight ${booking.flight}. E-ticket sent to ${$("#bkEmail").value.trim()} (demo).`;
  $("#doneRef").textContent = ref;
  $("#bookStep").hidden = true; $("#doneStep").hidden = false;
  $("#bookForm").reset();
  renderTripsCount();
});

// ---------- my trips ----------
function loadBookings() {
  try { return JSON.parse(localStorage.getItem(LS_KEY)) || []; } catch { return []; }
}
function renderTripsCount() {
  const n = loadBookings().length;
  const el = $("#tripsCount");
  el.hidden = n === 0; el.textContent = n;
}
$("#tripsBtn").addEventListener("click", () => {
  const all = loadBookings();
  $("#tripsList").innerHTML = all.length
    ? all.map((b, i) => `
      <div class="trip-row">
        <div class="t-head"><span>${airport(b.from).city} → ${airport(b.to).city}</span><span>${b.ref}</span></div>
        <div class="t-sub">${b.date} · ${b.dep} · flight ${b.flight} · ${b.pax} pax · ${egp(b.total)}</div>
        <button class="t-cancel" data-i="${i}">Cancel booking</button>
      </div>`).join("")
    : `<p class="trips-empty">No trips yet. Search a flight and book your first one.</p>`;
  $("#tripsModal").hidden = false;
});
$("#tripsList").addEventListener("click", e => {
  const b = e.target.closest(".t-cancel");
  if (!b) return;
  const all = loadBookings();
  all.splice(+b.dataset.i, 1);
  localStorage.setItem(LS_KEY, JSON.stringify(all));
  renderTripsCount();
  $("#tripsBtn").click(); $("#tripsBtn").click(); // re-render
  toast("Booking cancelled (demo).");
});
renderTripsCount();

// ---------- destinations ----------
$("#destGrid").innerHTML = DESTINATIONS.map(d => `
  <article class="dest-card" data-code="${d.code}">
    <img src="${d.img}" alt="${d.city}" loading="lazy">
    <div class="dest-body">
      <h3>${d.city}</h3>
      <p>${d.blurb}</p>
      <span class="dest-from">from ${egp(d.from)}</span>
    </div>
  </article>`).join("");
$("#destGrid").addEventListener("click", e => {
  const c = e.target.closest(".dest-card");
  if (!c) return;
  if (fromSel.value === c.dataset.code) fromSel.value = "CAI";
  toSel.value = c.dataset.code;
  window.scrollTo({ top: 0, behavior: "smooth" });
  toast(`${airport(c.dataset.code).city} selected as destination.`);
});

// ---------- fleet ----------
$("#fleetGrid").innerHTML = FLEET.map(f => `
  <article class="fleet-card">
    <h3>${f.type}</h3>
    <div class="spec"><span>${f.seats} seats</span><span>${f.range} range</span></div>
    <p>${f.note}</p>
  </article>`).join("");

// ---------- modal close + toast ----------
document.querySelectorAll(".modal").forEach(m =>
  m.addEventListener("click", e => { if (e.target.closest("[data-close]") || e.target.classList.contains("modal-backdrop")) m.hidden = true; })
);
let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.hidden = true, 2600);
}

// ---------- reveal on scroll ----------
document.querySelectorAll(".dest-card,.why-card,.fleet-card").forEach(el => el.classList.add("rev"));
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("in")), { threshold: .12 });
document.querySelectorAll(".rev").forEach(el => io.observe(el));
