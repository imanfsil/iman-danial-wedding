// Edit the wedding details in this file before publishing.
const WEDDING = {
  couple: "Iman & Danial",
  // Malaysia time (UTC+8). Change the time if your event starts at a different hour.
  dateTime: "2027-08-29T00:00:00+08:00",
  calendarStart: "20270829T000000",
  calendarEnd: "20270829T040000",
  venue: "Kebun by Brick and Glass",
  address: "[Add full venue address, Selangor, Malaysia]"
};

const screens = [...document.querySelectorAll(".screen")];
function showScreen(id) {
  screens.forEach(screen => screen.classList.toggle("active", screen.id === id));
  window.scrollTo({top: 0, behavior: "smooth"});
}
const envelope = document.getElementById("envelope");
function openEnvelope() {
  if (envelope.classList.contains("open")) return;
  envelope.classList.add("open");
  window.setTimeout(() => showScreen("screen-card"), 4300);
}
envelope.addEventListener("click", openEnvelope);
envelope.addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openEnvelope(); }
});
document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => showScreen(button.dataset.next));
});

const target = new Date(WEDDING.dateTime).getTime();
const pad = n => String(n).padStart(2, "0");
function updateCountdown() {
  let remaining = Math.max(0, target - Date.now());
  const day = Math.floor(remaining / 86400000); remaining %= 86400000;
  const hour = Math.floor(remaining / 3600000); remaining %= 3600000;
  const minute = Math.floor(remaining / 60000); remaining %= 60000;
  const second = Math.floor(remaining / 1000);
  document.getElementById("days").textContent = day;
  document.getElementById("hours").textContent = pad(hour);
  document.getElementById("minutes").textContent = pad(minute);
  document.getElementById("seconds").textContent = pad(second);
}
updateCountdown();
window.setInterval(updateCountdown, 1000);

document.getElementById("venue-address").textContent = WEDDING.address;
const locationQuery = encodeURIComponent(`${WEDDING.venue}, ${WEDDING.address}`);
document.getElementById("maps-link").href = `https://www.google.com/maps/search/?api=1&query=${locationQuery}`;
document.getElementById("waze-link").href = `https://waze.com/ul?q=${locationQuery}&navigate=yes`;

const eventTitle = encodeURIComponent(`Wedding of ${WEDDING.couple}`);
const eventDetails = encodeURIComponent("We look forward to celebrating with you.");
const eventLocation = encodeURIComponent(`${WEDDING.venue}, ${WEDDING.address}`);
document.getElementById("calendar-link").href =
  `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${eventTitle}&dates=${WEDDING.calendarStart}/${WEDDING.calendarEnd}&details=${eventDetails}&location=${eventLocation}&ctz=Asia%2FKuala_Lumpur`;
